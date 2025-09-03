package com.collexus.backend.admissions.dto;

import lombok.Data;
import lombok.Builder;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class EnrollmentResponse {
    private Long userId;
    private Long profileId;
    private String rollNumber; // for students
    private String employeeCode; // for faculty
    private String slug;
    private String message;
    private Boolean success;
}

