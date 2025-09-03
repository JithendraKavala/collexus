package com.collexus.backend.admissions.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FacultyStatusUpdateRequest {
    private String status;
    private Boolean isHodProposed;
    private String notes;
}












