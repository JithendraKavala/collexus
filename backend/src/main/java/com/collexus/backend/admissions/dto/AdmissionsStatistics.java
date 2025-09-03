package com.collexus.backend.admissions.dto;

import lombok.Builder;
import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AdmissionsStatistics {
    private long totalStudents;
    private long totalFaculty;
    private long totalDepartments;
    private long studentsThisMonth;
    private long facultyThisMonth;
    private String lastUpdated;
}

