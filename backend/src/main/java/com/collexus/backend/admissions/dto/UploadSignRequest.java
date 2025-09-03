package com.collexus.backend.admissions.dto;

import lombok.Data;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Data
public class UploadSignRequest {
    @NotBlank(message = "Purpose is required")
    private String purpose; // PHOTO, ID_DOC, MARKSHEET, QUALIFICATION
    
    @NotBlank(message = "Content type is required")
    private String contentType;
    
    @NotBlank(message = "File name is required")
    private String fileName;
    
    @NotNull(message = "File size is required")
    private Long fileSize;
    
    private String idempotencyKey;
}

