package com.collexus.backend.projects.dto;

import lombok.Data;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;


@Data
public class CreateCommentRequest {
    
    private UUID parentId; // For replies
    
    @NotBlank(message = "Comment body is required")
    @Size(min = 2, max = 2000, message = "Comment must be between 2 and 2000 characters")
    private String body;
}
