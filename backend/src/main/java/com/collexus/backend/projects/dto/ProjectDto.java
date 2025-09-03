package com.collexus.backend.projects.dto;

import com.collexus.backend.projects.entity.Project;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;


@Data
public class ProjectDto {
    private UUID id;
    private String tenantKey;
    private UUID ownerUserId;
    private String slug;
    private Project.SourceType sourceType;
    private String title;
    private String shortDesc;
    private String descMarkdown;
    private String coverUrl;
    private List<String> galleryJson;
    private String repoFullName;
    private String repoUrl;
    private String defaultBranch;
    private String liveUrl;
    private List<String> tags;
    private Project.Visibility visibility;
    private Boolean pinnedOnProfile;
    private Boolean featured;
    private Project.Status status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    // Additional fields for API responses
    private String ownerName;
    private String ownerEmail;
    private Long likesCount;
    private Long commentsCount;
    private Boolean userLiked;
    private List<CollaboratorDto> collaborators;
    private GithubStatsDto githubStats;
    
    @Data
    public static class CollaboratorDto {
        private Long userId;
        private String userName;
        private String userEmail;
        private ProjectCollaboratorDto.Role role;
        private LocalDateTime addedAt;
    }
    
    @Data
    public static class GithubStatsDto {
        private Integer stars;
        private Integer forks;
        private Integer watchers;
        private String primaryLanguage;
        private List<String> topics;
        private LocalDateTime lastPushedAt;
    }
}
