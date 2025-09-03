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
public class BulkImportResponse {
    private Integer totalRows;
    private Integer successfulRows;
    private Integer failedRows;
    private List<RowResult> results;
    private String errorReportUrl;
    private String message;
    
    @Data
    @Builder
    @AllArgsConstructor
    @NoArgsConstructor
    public static class RowResult {
        private Integer rowNumber;
        private Boolean success;
        private String message;
        private Long userId; // if successful
        private Long profileId; // if successful
        private String rollNumber; // for students
        private String employeeCode; // for faculty
    }
}

