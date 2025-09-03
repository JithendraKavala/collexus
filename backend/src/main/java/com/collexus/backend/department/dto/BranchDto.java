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
public class BranchDto {
    private Long id;
    private String code;
    private String name;
    private String type;
    private Integer duration;
    private Long departmentId;
    private String departmentName;
    private String description;
    private Boolean isActive;
    private Integer totalCourses;
    private Integer totalStudents;
    private OffsetDateTime createdAt;
    private OffsetDateTime updatedAt;
}












