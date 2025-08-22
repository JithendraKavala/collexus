package com.collexus.backend.branding;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Builder;

import java.time.OffsetDateTime;

@Entity
@Table(name = "college_config")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CollegeConfig {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "tenant_key", unique = true, nullable = false, length = 64)
    private String tenantKey;
    
    @Column(nullable = false, length = 200)
    private String name;
    
    @Column(name = "logo_url")
    private String logoUrl;
    
    @Column(name = "primary_color", length = 16)
    private String primaryColor;
    
    private String domain;
    
    @Column(columnDefinition = "jsonb")
    private String theme;
    
    @Column(name = "created_at")
    private OffsetDateTime createdAt;
    
    @Column(name = "updated_at")
    private OffsetDateTime updatedAt;
    
    @PrePersist
    protected void onCreate() {
        createdAt = OffsetDateTime.now();
        updatedAt = OffsetDateTime.now();
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = OffsetDateTime.now();
    }
    
    // Manual getters to ensure they're available
    public Long getId() { return id; }
    public String getTenantKey() { return tenantKey; }
    public String getName() { return name; }
    public String getLogoUrl() { return logoUrl; }
    public String getPrimaryColor() { return primaryColor; }
    public String getDomain() { return domain; }
    public String getTheme() { return theme; }
    public OffsetDateTime getCreatedAt() { return createdAt; }
    public OffsetDateTime getUpdatedAt() { return updatedAt; }
}
