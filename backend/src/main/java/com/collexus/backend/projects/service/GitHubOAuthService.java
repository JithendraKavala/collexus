package com.collexus.backend.projects.service;

import com.collexus.backend.auth.entity.ExternalAccount;
import com.collexus.backend.auth.service.ExternalAccountService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class GitHubOAuthService {
    
    @Autowired
    private ExternalAccountService externalAccountService;
    
    @Value("${github.client.id}")
    private String githubClientId;
    
    @Value("${github.client.secret}")
    private String githubClientSecret;
    
    @Value("${app.base-url:http://localhost:3000}")
    private String appBaseUrl;
    
    private final RestTemplate restTemplate = new RestTemplate();
    
    /**
     * Generate GitHub OAuth authorization URL
     */
    public String generateAuthUrl(String state) {
        String redirectUri = appBaseUrl + "/dashboard/student/github/callback";
        String scope = "read:user user:email repo";
        
        return String.format(
            "https://github.com/login/oauth/authorize?client_id=%s&redirect_uri=%s&scope=%s&state=%s",
            githubClientId,
            redirectUri,
            scope,
            state
        );
    }
    
    /**
     * Exchange authorization code for access token
     */
    public String exchangeCodeForToken(String code) {
        String url = "https://github.com/login/oauth/access_token";
        
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setAccept(Arrays.asList(MediaType.APPLICATION_JSON));
        
        Map<String, String> requestBody = new HashMap<>();
        requestBody.put("client_id", githubClientId);
        requestBody.put("client_secret", githubClientSecret);
        requestBody.put("code", code);
        requestBody.put("redirect_uri", appBaseUrl + "/dashboard/student/github/callback");
        
        HttpEntity<Map<String, String>> request = new HttpEntity<>(requestBody, headers);
        
        ResponseEntity<Map> response = restTemplate.postForEntity(url, request, Map.class);
        
        if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
            Map<String, Object> responseBody = response.getBody();
            if (responseBody.containsKey("access_token")) {
                return (String) responseBody.get("access_token");
            } else if (responseBody.containsKey("error")) {
                throw new RuntimeException("GitHub OAuth error: " + responseBody.get("error_description"));
            }
        }
        
        throw new RuntimeException("Failed to exchange code for access token");
    }
    
    /**
     * Fetch user information from GitHub API
     */
    public Map<String, Object> fetchUserInfo(String accessToken) {
        String url = "https://api.github.com/user";
        
        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", "Bearer " + accessToken);
        headers.set("Accept", "application/vnd.github.v3+json");
        headers.set("User-Agent", "Collexus-Student-Portal");
        
        HttpEntity<String> request = new HttpEntity<>(headers);
        
        ResponseEntity<Map> response = restTemplate.exchange(url, HttpMethod.GET, request, Map.class);
        
        if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
            return response.getBody();
        }
        
        throw new RuntimeException("Failed to fetch user information from GitHub");
    }
    
    /**
     * Fetch user email from GitHub API
     */
    public String fetchUserEmail(String accessToken) {
        try {
            String url = "https://api.github.com/user/emails";
            
            HttpHeaders headers = new HttpHeaders();
            headers.set("Authorization", "Bearer " + accessToken);
            headers.set("Accept", "application/vnd.github.v3+json");
            headers.set("User-Agent", "Collexus-Student-Portal");
            
            HttpEntity<String> request = new HttpEntity<>(headers);
            
            ResponseEntity<List> response = restTemplate.exchange(url, HttpMethod.GET, request, List.class);
            
            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                List<Map<String, Object>> emails = response.getBody();
                for (Map<String, Object> email : emails) {
                    if (Boolean.TRUE.equals(email.get("primary"))) {
                        return (String) email.get("email");
                    }
                }
            }
        } catch (Exception e) {
            // Email fetching is optional, don't fail the whole process
            System.err.println("Could not fetch user email: " + e.getMessage());
        }
        
        return null;
    }
    
    /**
     * Link GitHub account to user
     */
    public ExternalAccount linkGitHubAccount(Long userId, String accessToken) {
        // Fetch user information from GitHub
        Map<String, Object> userInfo = fetchUserInfo(accessToken);
        String email = fetchUserEmail(accessToken);
        
        // Create external account
        ExternalAccount account = new ExternalAccount();
        account.setUserId(userId);
        account.setProvider("GITHUB");
        account.setProviderUserId(userInfo.get("id").toString());
        account.setUsername((String) userInfo.get("login"));
        account.setEmail(email);
        account.setAvatarUrl((String) userInfo.get("avatar_url"));
        account.setAccessTokenEncrypted(accessToken); // Will be encrypted by service
        account.setScopes(Arrays.asList("read:user", "user:email", "repo"));
        account.setLinkedAt(LocalDateTime.now());
        account.setLastSyncAt(LocalDateTime.now());
        account.setRevoked(false);
        
        // Save to database
        return externalAccountService.saveExternalAccount(account);
    }
    
    /**
     * Get GitHub account for user
     */
    public ExternalAccount getGitHubAccount(Long userId) {
        return externalAccountService.findByUserIdAndProvider(userId, "GITHUB").orElse(null);
    }
    
    /**
     * Unlink GitHub account
     */
    public void unlinkGitHubAccount(Long userId) {
        externalAccountService.revokeAccount(userId, "GITHUB");
    }
    
    /**
     * Get GitHub access token for user
     */
    public String getGitHubAccessToken(Long userId) {
        return externalAccountService.getDecryptedAccessToken(userId, "GITHUB");
    }
    
    /**
     * Update last sync time
     */
    public void updateLastSyncTime(Long userId) {
        externalAccountService.updateLastSyncTime(userId, "GITHUB");
    }
}
