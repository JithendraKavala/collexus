package com.collexus.backend.auth.service;

import com.collexus.backend.auth.entity.ExternalAccount;
import com.collexus.backend.auth.repository.ExternalAccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.util.Base64;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class ExternalAccountService {
    
    @Autowired
    private ExternalAccountRepository externalAccountRepository;
    
    // In production, use a proper key management system
    private static final String ENCRYPTION_KEY = "MySecretKey12345"; // 16 bytes for AES-128
    private static final String ALGORITHM = "AES";
    
    /**
     * Create or update an external account
     */
    public ExternalAccount saveExternalAccount(ExternalAccount account) {
        // Encrypt sensitive tokens before saving
        if (account.getAccessTokenEncrypted() != null) {
            account.setAccessTokenEncrypted(encrypt(account.getAccessTokenEncrypted()));
        }
        if (account.getRefreshTokenEncrypted() != null) {
            account.setRefreshTokenEncrypted(encrypt(account.getRefreshTokenEncrypted()));
        }
        
        return externalAccountRepository.save(account);
    }
    
    /**
     * Find external account by user ID and provider
     */
    public Optional<ExternalAccount> findByUserIdAndProvider(Long userId, String provider) {
        return externalAccountRepository.findActiveByUserIdAndProvider(userId, provider);
    }
    
    /**
     * Find external account by provider and provider user ID
     */
    public Optional<ExternalAccount> findByProviderAndProviderUserId(String provider, String providerUserId) {
        return externalAccountRepository.findByProviderAndProviderUserId(provider, providerUserId);
    }
    
    /**
     * Get all external accounts for a user
     */
    public List<ExternalAccount> findByUserId(Long userId) {
        return externalAccountRepository.findActiveByUserId(userId);
    }
    
    /**
     * Check if user has linked account with specific provider
     */
    public boolean hasLinkedAccount(Long userId, String provider) {
        return externalAccountRepository.existsByUserIdAndProvider(userId, provider);
    }
    
    /**
     * Revoke an external account
     */
    public void revokeAccount(Long userId, String provider) {
        Optional<ExternalAccount> account = externalAccountRepository.findByUserIdAndProvider(userId, provider);
        if (account.isPresent()) {
            ExternalAccount externalAccount = account.get();
            externalAccount.setRevoked(true);
            externalAccount.setAccessTokenEncrypted(null);
            externalAccount.setRefreshTokenEncrypted(null);
            externalAccountRepository.save(externalAccount);
        }
    }
    
    /**
     * Update last sync time
     */
    public void updateLastSyncTime(Long userId, String provider) {
        Optional<ExternalAccount> account = externalAccountRepository.findByUserIdAndProvider(userId, provider);
        if (account.isPresent()) {
            ExternalAccount externalAccount = account.get();
            externalAccount.setLastSyncAt(java.time.LocalDateTime.now());
            externalAccountRepository.save(externalAccount);
        }
    }
    
    /**
     * Get decrypted access token
     */
    public String getDecryptedAccessToken(Long userId, String provider) {
        Optional<ExternalAccount> account = externalAccountRepository.findActiveByUserIdAndProvider(userId, provider);
        if (account.isPresent() && account.get().getAccessTokenEncrypted() != null) {
            return decrypt(account.get().getAccessTokenEncrypted());
        }
        return null;
    }
    
    /**
     * Simple encryption method (in production, use proper encryption)
     */
    private String encrypt(String plainText) {
        try {
            SecretKeySpec secretKey = new SecretKeySpec(ENCRYPTION_KEY.getBytes(StandardCharsets.UTF_8), ALGORITHM);
            Cipher cipher = Cipher.getInstance(ALGORITHM);
            cipher.init(Cipher.ENCRYPT_MODE, secretKey);
            byte[] encryptedBytes = cipher.doFinal(plainText.getBytes(StandardCharsets.UTF_8));
            return Base64.getEncoder().encodeToString(encryptedBytes);
        } catch (Exception e) {
            throw new RuntimeException("Encryption failed", e);
        }
    }
    
    /**
     * Simple decryption method (in production, use proper decryption)
     */
    private String decrypt(String encryptedText) {
        try {
            SecretKeySpec secretKey = new SecretKeySpec(ENCRYPTION_KEY.getBytes(StandardCharsets.UTF_8), ALGORITHM);
            Cipher cipher = Cipher.getInstance(ALGORITHM);
            cipher.init(Cipher.DECRYPT_MODE, secretKey);
            byte[] decryptedBytes = cipher.doFinal(Base64.getDecoder().decode(encryptedText));
            return new String(decryptedBytes, StandardCharsets.UTF_8);
        } catch (Exception e) {
            throw new RuntimeException("Decryption failed", e);
        }
    }
}
