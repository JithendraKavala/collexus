package com.collexus.backend.admissions.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StudentUpdateRequest {
    private String name;
    private String email;
    private String rollNumber;
    private String department;
    private Integer batchYear;
    private Integer semester;
    private String section;
    private String status;
    private Boolean hostelNeeded;
}












