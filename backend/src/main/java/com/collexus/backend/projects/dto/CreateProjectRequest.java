package com.collexus.backend.projects.dto;

import com.collexus.backend.projects.entity.Project;
import lombok.Data;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.List;

@Data
public class CreateProjectRequest {
    
    @NotBlank(message = "Title is required")
    @Size(max = 200, message = "Title must not exceed 200 characters")
    private String title;
    
    @Size(max = 200, message = "Short description must not exceed 200 characters")
    private String shortDesc;
    
    private String descMarkdown;
    
    private String coverUrl;
    
    private List<String> galleryJson;
    
    private String repoFullName; // For GitHub projects
    
    private String liveUrl;
    
    private List<String> tags;
    
    private Project.Visibility visibility = Project.Visibility.PUBLIC;
    
    private Boolean pinnedOnProfile = false;
    
    private Project.SourceType sourceType = Project.SourceType.MANUAL;
}
