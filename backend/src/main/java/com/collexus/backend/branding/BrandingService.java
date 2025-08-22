package com.collexus.backend.branding;

import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class BrandingService {
    
    private static final Logger log = LoggerFactory.getLogger(BrandingService.class);
    
    private final CollegeConfigRepository collegeConfigRepository;
    
    @Value("${collexus.tenant.key:demo}")
    private String defaultTenantKey;
    
    public BrandingService(CollegeConfigRepository collegeConfigRepository) {
        this.collegeConfigRepository = collegeConfigRepository;
    }
    
    /**
     * Resolve college configuration for a given host
     * Falls back to default tenant if no domain match is found
     */
    public CollegeConfig resolveForHost(String host, String fallbackTenant) {
        log.debug("Resolving branding for host: {}, fallback: {}", host, fallbackTenant);
        
        // First try to find by domain
        if (host != null && !host.trim().isEmpty()) {
            Optional<CollegeConfig> domainConfig = collegeConfigRepository.findByDomain(host);
            if (domainConfig.isPresent()) {
                log.debug("Found configuration for domain: {}", host);
                return domainConfig.get();
            }
        }
        
        // Fallback to tenant key
        String tenantKey = fallbackTenant != null ? fallbackTenant : defaultTenantKey;
        return collegeConfigRepository.findByTenantKey(tenantKey)
            .orElseThrow(() -> new IllegalStateException(
                String.format("Tenant configuration not found for key: %s", tenantKey)
            ));
    }
    
    /**
     * Get configuration by tenant key
     */
    public CollegeConfig getByTenantKey(String tenantKey) {
        return collegeConfigRepository.findByTenantKey(tenantKey)
            .orElseThrow(() -> new IllegalStateException(
                String.format("Tenant configuration not found for key: %s", tenantKey)
            ));
    }
    
    /**
     * Get configuration by domain
     */
    public Optional<CollegeConfig> getByDomain(String domain) {
        return collegeConfigRepository.findByDomain(domain);
    }
    
    /**
     * Get default tenant configuration
     */
    public CollegeConfig getDefaultTenant() {
        return getByTenantKey(defaultTenantKey);
    }
}
