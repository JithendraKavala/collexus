package com.collexus.backend.projects.dto;

import com.collexus.backend.projects.dto.ProjectCollaboratorDto.Role;
import lombok.Data;

import jakarta.validation.constraints.NotNull;


@Data
public class AddCollaboratorRequest {
    
    @NotNull(message = "User ID is required")
    private Long userId;
    
    @NotNull(message = "Role is required")
    private Role role;
}
