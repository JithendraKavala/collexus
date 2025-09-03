package com.collexus.backend.projects.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;
import java.util.List;


@Entity
@Table(name = "github_repo_snapshot", 
       uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "repo_full_name"}))
@Data
@EqualsAndHashCode(callSuper = false)
public class GithubRepoSnapshot {
    
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;
    
    @Column(name = "user_id", nullable = false)
    private Long userId;
    
    @Column(name = "repo_full_name", nullable = false, length = 200)
    private String repoFullName;
    
    @Column(name = "stars")
    private Integer stars = 0;
    
    @Column(name = "forks")
    private Integer forks = 0;
    
    @Column(name = "watchers")
    private Integer watchers = 0;
    
    @Column(name = "primary_language", length = 50)
    private String primaryLanguage;
    
    @JdbcTypeCode(SqlTypes.ARRAY)
    @Column(name = "topics", columnDefinition = "text[]")
    private List<String> topics;
    
    @Column(name = "last_pushed_at")
    private LocalDateTime lastPushedAt;
    
    @Column(name = "fetched_at")
    private LocalDateTime fetchedAt;
    
    @CreationTimestamp
    @Column(name = "created_at")
    private LocalDateTime createdAt;
}
