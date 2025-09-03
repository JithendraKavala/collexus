package com.collexus.backend.projects.service;

import com.collexus.backend.projects.dto.*;
import com.collexus.backend.projects.entity.*;
import com.collexus.backend.projects.repository.*;
import com.collexus.backend.user.User;
import com.collexus.backend.user.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class GithubService {
    
    private final ExternalAccountRepository externalAccountRepository;
    private final GithubRepoSnapshotRepository repoSnapshotRepository;
    private final UserRepository userRepository;
    private final RestTemplate restTemplate = new RestTemplate();
    
    @Value("${github.client-id:}")
    private String githubClientId;
    
    @Value("${github.client-secret:}")
    private String githubClientSecret;
    
    @Value("${github.redirect-uri:}")
    private String githubRedirectUri;
    
    private static final String GITHUB_API_BASE = "https://api.github.com";
    private static final String GITHUB_OAUTH_BASE = "https://github.com/login/oauth";
    
    // OAuth flow
    public String getGithubAuthUrl() {
        return UriComponentsBuilder.fromHttpUrl(GITHUB_OAUTH_BASE + "/authorize")
            .queryParam("client_id", githubClientId)
            .queryParam("redirect_uri", githubRedirectUri)
            .queryParam("scope", "read:user user:email repo")
            .queryParam("state", UUID.randomUUID().toString())
            .build()
            .toUriString();
    }
    
    public ExternalAccountDto linkGithubAccount(String code, Long userId) {
        log.info("Linking GitHub account for user: {}", userId);
        
        // Exchange code for access token
        String accessToken = exchangeCodeForToken(code);
        
        // Get user info from GitHub
        GithubUserInfo userInfo = getGithubUserInfo(accessToken);
        
        // Check if account is already linked
        Optional<ExternalAccount> existingAccount = externalAccountRepository
            .findByUserIdAndProvider(userId, ExternalAccount.Provider.GITHUB);
        
        ExternalAccount account;
        if (existingAccount.isPresent()) {
            account = existingAccount.get();
            account.setAccessTokenEncrypted(encryptToken(accessToken));
            account.setUsername(userInfo.getLogin());
            account.setAvatarUrl(userInfo.getAvatarUrl());
            account.setRevoked(false);
            account.setLastSyncAt(LocalDateTime.now());
        } else {
            account = new ExternalAccount();
            account.setUserId(userId);
            account.setProvider(ExternalAccount.Provider.GITHUB);
            account.setProviderUserId(userInfo.getId().toString());
            account.setUsername(userInfo.getLogin());
            account.setAvatarUrl(userInfo.getAvatarUrl());
            account.setAccessTokenEncrypted(encryptToken(accessToken));
            account.setScopes(Arrays.asList("read:user", "user:email", "repo"));
            account.setLinkedAt(LocalDateTime.now());
            account.setLastSyncAt(LocalDateTime.now());
        }
        
        account = externalAccountRepository.save(account);
        
        // Sync repositories
        syncUserRepositories(userId);
        
        return convertToDto(account);
    }
    
    public void unlinkGithubAccount(Long userId) {
        log.info("Unlinking GitHub account for user: {}", userId);
        
        Optional<ExternalAccount> account = externalAccountRepository
            .findByUserIdAndProvider(userId, ExternalAccount.Provider.GITHUB);
        
        if (account.isPresent()) {
            // Delete repository snapshots
            repoSnapshotRepository.deleteByUserIdAndFetchedAtBefore(userId, LocalDateTime.now());
            
            // Delete external account
            externalAccountRepository.delete(account.get());
        }
    }
    
    public ExternalAccountDto getGithubStatus(Long userId) {
        Optional<ExternalAccount> account = externalAccountRepository
            .findByUserIdAndProvider(userId, ExternalAccount.Provider.GITHUB);
        
        if (account.isPresent() && !account.get().getRevoked()) {
            return convertToDto(account.get());
        }
        
        return null;
    }
    
    public List<GithubRepoDto> getUserRepositories(Long userId, String visibility) {
        log.info("Getting repositories for user: {}", userId);
        
        Optional<ExternalAccount> account = externalAccountRepository
            .findByUserIdAndProvider(userId, ExternalAccount.Provider.GITHUB);
        
        if (account.isEmpty() || account.get().getRevoked()) {
            throw new RuntimeException("GitHub account not linked");
        }
        
        String accessToken = decryptToken(account.get().getAccessTokenEncrypted());
        
        try {
            // Fetch repositories from GitHub API
            String url = GITHUB_API_BASE + "/user/repos";
            if (visibility != null && !visibility.equals("all")) {
                url += "?visibility=" + visibility;
            }
            
            HttpHeaders headers = new HttpHeaders();
            headers.set("Authorization", "token " + accessToken);
            headers.set("Accept", "application/vnd.github.v3+json");
            
            HttpEntity<String> entity = new HttpEntity<>(headers);
            ResponseEntity<GithubRepoDto[]> response = restTemplate.exchange(
                url, HttpMethod.GET, entity, GithubRepoDto[].class);
            
            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                return Arrays.asList(response.getBody());
            }
            
        } catch (Exception e) {
            log.error("Error fetching repositories from GitHub", e);
            // Mark token as revoked if unauthorized
            if (e.getMessage().contains("401")) {
                account.get().setRevoked(true);
                externalAccountRepository.save(account.get());
            }
        }
        
        return Collections.emptyList();
    }
    
    public void syncUserRepositories(Long userId) {
        log.info("Syncing repositories for user: {}", userId);
        
        Optional<ExternalAccount> account = externalAccountRepository
            .findByUserIdAndProvider(userId, ExternalAccount.Provider.GITHUB);
        
        if (account.isEmpty() || account.get().getRevoked()) {
            return;
        }
        
        String accessToken = decryptToken(account.get().getAccessTokenEncrypted());
        
        try {
            // Fetch all repositories
            List<GithubRepoDto> repos = getUserRepositories(userId, "all");
            
            for (GithubRepoDto repo : repos) {
                // Check if snapshot exists
                Optional<GithubRepoSnapshot> existingSnapshot = repoSnapshotRepository
                    .findByUserIdAndRepoFullName(userId, repo.getFullName());
                
                GithubRepoSnapshot snapshot;
                if (existingSnapshot.isPresent()) {
                    snapshot = existingSnapshot.get();
                } else {
                    snapshot = new GithubRepoSnapshot();
                    snapshot.setUserId(userId);
                    snapshot.setRepoFullName(repo.getFullName());
                }
                
                // Update snapshot data
                snapshot.setStars(repo.getStars());
                snapshot.setForks(repo.getForks());
                snapshot.setWatchers(repo.getWatchers());
                snapshot.setPrimaryLanguage(repo.getLanguage());
                snapshot.setTopics(repo.getTopics());
                snapshot.setLastPushedAt(repo.getPushedAt());
                snapshot.setFetchedAt(LocalDateTime.now());
                
                repoSnapshotRepository.save(snapshot);
            }
            
            // Update last sync time
            account.get().setLastSyncAt(LocalDateTime.now());
            externalAccountRepository.save(account.get());
            
        } catch (Exception e) {
            log.error("Error syncing repositories", e);
            if (e.getMessage().contains("401")) {
                account.get().setRevoked(true);
                externalAccountRepository.save(account.get());
            }
        }
    }
    
    public List<GithubRepoSnapshot> getRepositorySnapshots(Long userId) {
        return repoSnapshotRepository.findByUserIdOrderByFetchedAtDesc(userId);
    }
    
    // Helper methods
    private String exchangeCodeForToken(String code) {
        String url = GITHUB_OAUTH_BASE + "/access_token";
        
        Map<String, String> requestBody = new HashMap<>();
        requestBody.put("client_id", githubClientId);
        requestBody.put("client_secret", githubClientSecret);
        requestBody.put("code", code);
        
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("Accept", "application/json");
        
        HttpEntity<Map<String, String>> entity = new HttpEntity<>(requestBody, headers);
        
        try {
            ResponseEntity<Map> response = restTemplate.postForEntity(url, entity, Map.class);
            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                Map<String, Object> body = response.getBody();
                return (String) body.get("access_token");
            }
        } catch (Exception e) {
            log.error("Error exchanging code for token", e);
        }
        
        throw new RuntimeException("Failed to exchange code for access token");
    }
    
    private GithubUserInfo getGithubUserInfo(String accessToken) {
        String url = GITHUB_API_BASE + "/user";
        
        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", "token " + accessToken);
        headers.set("Accept", "application/vnd.github.v3+json");
        
        HttpEntity<String> entity = new HttpEntity<>(headers);
        
        try {
            ResponseEntity<GithubUserInfo> response = restTemplate.exchange(
                url, HttpMethod.GET, entity, GithubUserInfo.class);
            
            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                return response.getBody();
            }
        } catch (Exception e) {
            log.error("Error fetching GitHub user info", e);
        }
        
        throw new RuntimeException("Failed to fetch GitHub user info");
    }
    
    private String encryptToken(String token) {
        // In production, use proper encryption
        // For now, just return the token (this is NOT secure)
        return token;
    }
    
    private String decryptToken(String encryptedToken) {
        // In production, use proper decryption
        // For now, just return the token (this is NOT secure)
        return encryptedToken;
    }
    
    private ExternalAccountDto convertToDto(ExternalAccount account) {
        ExternalAccountDto dto = new ExternalAccountDto();
        dto.setId(account.getId());
        dto.setUserId(account.getUserId());
        dto.setProvider(account.getProvider());
        dto.setProviderUserId(account.getProviderUserId());
        dto.setUsername(account.getUsername());
        dto.setAvatarUrl(account.getAvatarUrl());
        dto.setScopes(account.getScopes());
        dto.setLinkedAt(account.getLinkedAt());
        dto.setLastSyncAt(account.getLastSyncAt());
        dto.setRevoked(account.getRevoked());
        dto.setCreatedAt(account.getCreatedAt());
        dto.setUpdatedAt(account.getUpdatedAt());
        return dto;
    }
    
    // Inner class for GitHub user info
    private static class GithubUserInfo {
        private Long id;
        private String login;
        private String avatarUrl;
        
        // Getters and setters
        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        public String getLogin() { return login; }
        public void setLogin(String login) { this.login = login; }
        public String getAvatarUrl() { return avatarUrl; }
        public void setAvatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; }
    }
}
