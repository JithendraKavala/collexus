package com.collexus.backend.projects.dto;

import com.collexus.backend.projects.entity.ProjectCollaborator;
import lombok.Data;

import java.time.LocalDateTime;


@Data
public class ProjectCollaboratorDto {
    private UUID id;
    private UUID projectId;
    private Long userId;
    private Role role;
    private UUID addedBy;
    private LocalDateTime createdAt;
    
    // Additional fields for API responses
    private String userName;
    private String userEmail;
    private String userRole; // User's system role (Student/Faculty/Admin)
    
    public enum Role {
        OWNER, STUDENT_COLLABORATOR, TEACHER_MENTOR
    }
}
