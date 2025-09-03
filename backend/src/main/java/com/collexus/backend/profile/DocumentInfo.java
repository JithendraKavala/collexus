package com.collexus.backend.profile;

import lombok.Data;

@Data
public class DocumentInfo {
    private String documentType; // PHOTO, MARKSHEET, ID_PROOF, etc.
    private String fileName;
    private String fileUrl;
    private String mimeType;
    private Long fileSize;
    private String uploadedAt;
}

