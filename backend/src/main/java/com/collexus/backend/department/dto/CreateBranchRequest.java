package com.collexus.backend.department.dto;

import lombok.Data;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Max;

@Data
public class CreateBranchRequest {
    @NotBlank(message = "Branch code is required")
    @Size(max = 20, message = "Branch code must be less than 20 characters")
    private String code;
    
    @NotBlank(message = "Branch name is required")
    @Size(max = 100, message = "Branch name must be less than 100 characters")
    private String name;
    
    @NotBlank(message = "Branch type is required")
    private String type;
    
    @NotNull(message = "Duration is required")
    @Min(value = 1, message = "Duration must be at least 1 year")
    @Max(value = 6, message = "Duration must be at most 6 years")
    private Integer duration;
    
    @NotNull(message = "Department ID is required")
    private Long departmentId;
    
    private String description;
    
    private Boolean isActive = true;
}












