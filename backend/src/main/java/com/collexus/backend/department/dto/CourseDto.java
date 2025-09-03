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
public class CourseDto {
    private Long id;
    private String code;
    private String name;
    private String title;
    private Long branchId;
    private String branchName;
    private Long departmentId;
    private String departmentName;
    private Integer credits;
    private Integer semester;
    private String description;
    private String courseType;
    private Boolean isActive;
    private OffsetDateTime createdAt;
    private OffsetDateTime updatedAt;
}












