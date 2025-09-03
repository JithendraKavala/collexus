package com.collexus.backend.department.dto;

import lombok.Data;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Data
public class CreateDepartmentRequest {
    @NotBlank(message = "Department code is required")
    @Size(max = 20, message = "Department code must be less than 20 characters")
    private String code;
    
    @NotBlank(message = "Department name is required")
    @Size(max = 100, message = "Department name must be less than 100 characters")
    private String name;
    
    private Long hodUserId;
}












