package com.collexus.backend.branding;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/branding")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000"}) // Allow frontend for Day-1
public class BrandingController {

    private final BrandingService brandingService;

    @Value("${collexus.tenant.key:demo}")
    private String defaultTenant;

    /**
     * Get branding configuration for the current host
     */
    @GetMapping("/config")
    public ResponseEntity<Map<String, Object>> getBranding(
            @RequestHeader(value = "Host", required = false) String host) {
        
        try {
            var config = brandingService.resolveForHost(host, defaultTenant);
            
            Map<String, Object> response = new HashMap<>();
            response.put("tenantKey", config.getTenantKey());
            response.put("name", config.getName());
            response.put("logoUrl", config.getLogoUrl());
            response.put("primaryColor", config.getPrimaryColor());
            response.put("domain", config.getDomain());
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("error", "Failed to resolve branding configuration");
            error.put("message", e.getMessage());
            return ResponseEntity.internalServerError().body(error);
        }
    }

    /**
     * Get branding configuration by tenant key
     */
    @GetMapping("/config/{tenantKey}")
    public ResponseEntity<Map<String, Object>> getBrandingByTenant(
            @PathVariable String tenantKey) {
        
        try {
            var config = brandingService.getByTenantKey(tenantKey);
            
            Map<String, Object> response = new HashMap<>();
            response.put("tenantKey", config.getTenantKey());
            response.put("name", config.getName());
            response.put("logoUrl", config.getLogoUrl());
            response.put("primaryColor", config.getPrimaryColor());
            response.put("domain", config.getDomain());
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("error", "Tenant not found");
            error.put("message", e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * Health check endpoint for branding service
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> health() {
        Map<String, Object> health = new HashMap<>();
        health.put("status", "UP");
        health.put("service", "branding");
        health.put("timestamp", System.currentTimeMillis());
        return ResponseEntity.ok(health);
    }
}


