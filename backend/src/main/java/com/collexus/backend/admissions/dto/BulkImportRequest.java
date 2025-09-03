package com.collexus.backend.admissions.dto;

import lombok.Data;
import java.util.List;

@Data
public class BulkImportRequest {
    private String type; // "STUDENT" or "FACULTY"
    private List<String> csvData; // Base64 encoded CSV content
    private String idempotencyKey;
}

