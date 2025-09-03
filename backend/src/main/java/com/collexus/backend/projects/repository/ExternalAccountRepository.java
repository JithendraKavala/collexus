package com.collexus.backend.projects.repository;

import com.collexus.backend.projects.entity.ExternalAccount;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;


@Repository
public interface ExternalAccountRepository extends JpaRepository<ExternalAccount, UUID> {
    
    // Find by user and provider
    Optional<ExternalAccount> findByUserIdAndProvider(Long userId, ExternalAccount.Provider provider);
    
    // Find by provider and provider user ID
    Optional<ExternalAccount> findByProviderAndProviderUserId(
        ExternalAccount.Provider provider, 
        String providerUserId
    );
    
    // Find all accounts for a user
    List<ExternalAccount> findByUserIdOrderByLinkedAtDesc(Long userId);
    
    // Find active (non-revoked) accounts
    List<ExternalAccount> findByRevokedFalseOrderByLastSyncAtDesc();
    
    // Find accounts that need sync (older than specified time)
    @Query("SELECT ea FROM ExternalAccount ea WHERE " +
           "ea.revoked = false AND " +
           "(ea.lastSyncAt IS NULL OR ea.lastSyncAt < :cutoffTime)")
    List<ExternalAccount> findAccountsNeedingSync(@Param("cutoffTime") java.time.LocalDateTime cutoffTime);
    
    // Check if user has linked account
    boolean existsByUserIdAndProviderAndRevokedFalse(Long userId, ExternalAccount.Provider provider);
    
    // Find by username
    Optional<ExternalAccount> findByProviderAndUsername(ExternalAccount.Provider provider, String username);
}
