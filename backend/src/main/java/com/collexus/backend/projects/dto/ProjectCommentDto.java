package com.collexus.backend.projects.dto;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;


@Data
public class ProjectCommentDto {
    private UUID id;
    private UUID projectId;
    private Long userId;
    private UUID parentId;
    private String body;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    // Additional fields for API responses
    private String userName;
    private String userEmail;
    private String userRole; // User's system role (Student/Faculty/Admin)
    private List<ProjectCommentDto> replies;
    private Boolean canDelete; // Whether current user can delete this comment
}
