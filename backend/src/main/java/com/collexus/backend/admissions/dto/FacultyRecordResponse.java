package com.collexus.backend.admissions.dto;

import lombok.Builder;
import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class FacultyRecordResponse {
    private Long id;
    private String name;
    private String email;
    private String employeeCode;
    private String department;
    private String designation;
    private Integer experienceYears;
    private Boolean isHodProposed;
    private String status;
}

