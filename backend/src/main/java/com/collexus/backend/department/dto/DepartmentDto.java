package com.collexus.backend.department.dto;

import lombok.Data;
import lombok.Builder;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.OffsetDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DepartmentDto {
    private Long id;
    private String code;
    private String name;
    private Long hodUserId;
    private String hodName;
    private Integer totalFaculty;
    private Integer totalStudents;
    private Integer totalBranches;
    private Integer totalCourses;
    private OffsetDateTime createdAt;
    private OffsetDateTime updatedAt;
}












