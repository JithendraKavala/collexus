package com.collexus.backend.admissions.dto;

import lombok.Builder;
import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class StudentRecordResponse {
    private Long id;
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
