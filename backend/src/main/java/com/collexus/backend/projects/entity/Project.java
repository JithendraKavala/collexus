package com.collexus.backend.projects.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;
import java.util.List;


@Entity
@Table(name = "project")
@Data
@EqualsAndHashCode(callSuper = false)
public class Project {
    
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;
    
    @Column(name = "tenant_key", nullable = false)
    private String tenantKey = "default";
    
    @Column(name = "owner_user_id", nullable = false)
    private Long ownerUserId;
    
    @Column(name = "slug", nullable = false, unique = true)
    private String slug;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "source_type", nullable = false)
    private SourceType sourceType;
    
    @Column(name = "title", nullable = false, length = 200)
    private String title;
    
    @Column(name = "short_desc", length = 200)
    private String shortDesc;
    
    @Column(name = "desc_markdown", columnDefinition = "TEXT")
    private String descMarkdown;
    
    @Column(name = "cover_url")
    private String coverUrl;
    
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "gallery_json", columnDefinition = "jsonb")
    private List<String> galleryJson;
    
    @Column(name = "repo_full_name", length = 200)
    private String repoFullName;
    
    @Column(name = "repo_url")
    private String repoUrl;
    
    @Column(name = "default_branch", length = 100)
    private String defaultBranch = "main";
    
    @Column(name = "live_url")
    private String liveUrl;
    
    @JdbcTypeCode(SqlTypes.ARRAY)
    @Column(name = "tags", columnDefinition = "text[]")
    private List<String> tags;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "visibility")
    private Visibility visibility = Visibility.PUBLIC;
    
    @Column(name = "pinned_on_profile")
    private Boolean pinnedOnProfile = false;
    
    @Column(name = "featured")
    private Boolean featured = false;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "status")
    private Status status = Status.DRAFT;
    
    @CreationTimestamp
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    public enum SourceType {
        GITHUB, MANUAL
    }
    
    public enum Visibility {
        PUBLIC, PRIVATE
    }
    
    public enum Status {
        DRAFT, ACTIVE, ARCHIVED
    }
}
