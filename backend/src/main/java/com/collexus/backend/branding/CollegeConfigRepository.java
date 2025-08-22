package com.collexus.backend.branding;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CollegeConfigRepository extends JpaRepository<CollegeConfig, Long> {
    
    /**
     * Find college configuration by tenant key
     */
    Optional<CollegeConfig> findByTenantKey(String tenantKey);
    
    /**
     * Find college configuration by domain
     */
    Optional<CollegeConfig> findByDomain(String domain);
    
    /**
     * Check if tenant key exists
     */
    boolean existsByTenantKey(String tenantKey);
    
    /**
     * Check if domain exists
     */
    boolean existsByDomain(String domain);
    
    /**
     * Find by tenant key or domain (for flexible lookup)
     */
    @Query("SELECT c FROM CollegeConfig c WHERE c.tenantKey = :identifier OR c.domain = :identifier")
    Optional<CollegeConfig> findByTenantKeyOrDomain(@Param("identifier") String identifier);
}


