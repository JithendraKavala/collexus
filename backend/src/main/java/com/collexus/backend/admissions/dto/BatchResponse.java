package com.collexus.backend.admissions.dto;

import lombok.Data;
import lombok.Builder;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class BatchResponse {
    private Integer year;
    private String departmentCode;
    private List<String> sections;
    private Integer currentSemester;
    private Boolean isActive;
}

