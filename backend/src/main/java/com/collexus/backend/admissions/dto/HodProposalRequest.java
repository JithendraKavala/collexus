package com.collexus.backend.admissions.dto;

import lombok.Data;
import jakarta.validation.constraints.NotNull;

@Data
public class HodProposalRequest {
    @NotNull(message = "Faculty user ID is required")
    private Long facultyUserId;
    
    @NotNull(message = "Department ID is required")
    private Long departmentId;
    
    private String reason;
}

