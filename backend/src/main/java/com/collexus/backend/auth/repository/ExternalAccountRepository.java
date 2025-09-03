package com.collexus.backend.auth.repository;

import com.collexus.backend.auth.entity.ExternalAccount;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ExternalAccountRepository extends JpaRepository<ExternalAccount, Long> {
    
    /**
     * Find external account by user ID and provider
     */
    Optional<ExternalAccount> findByUserIdAndProvider(Long userId, String provider);
    
    /**
     * Find external account by provider and provider user ID
     */
    Optional<ExternalAccount> findByProviderAndProviderUserId(String provider, String providerUserId);
    
    /**
     * Find all external accounts for a user
     */
    List<ExternalAccount> findByUserId(Long userId);
    
    /**
     * Find all external accounts by provider
     */
    List<ExternalAccount> findByProvider(String provider);
    
    /**
     * Check if user has linked account with specific provider
     */
    boolean existsByUserIdAndProvider(Long userId, String provider);
    
    /**
     * Find all non-revoked external accounts for a user
     */
    @Query("SELECT ea FROM ExternalAccount ea WHERE ea.userId = :userId AND ea.revoked = false")
    List<ExternalAccount> findActiveByUserId(@Param("userId") Long userId);
    
    /**
     * Find non-revoked external account by user ID and provider
     */
    @Query("SELECT ea FROM ExternalAccount ea WHERE ea.userId = :userId AND ea.provider = :provider AND ea.revoked = false")
    Optional<ExternalAccount> findActiveByUserIdAndProvider(@Param("userId") Long userId, @Param("provider") String provider);
    
    /**
     * Count external accounts by provider
     */
    long countByProvider(String provider);
    
    /**
     * Count active external accounts by provider
     */
    @Query("SELECT COUNT(ea) FROM ExternalAccount ea WHERE ea.provider = :provider AND ea.revoked = false")
    long countActiveByProvider(@Param("provider") String provider);
}
