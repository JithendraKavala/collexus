package com.collexus.backend.admissions.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FacultyUpdateRequest {
    private String name;
    private String email;
    private String employeeCode;
    private String department;
    private String designation;
    private Integer experienceYears;
    private String status;
}












