package com.collexus.backend.admissions.dto;

import lombok.Data;
import lombok.Builder;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class UploadSignResponse {
    private String uploadUrl;
    private String fileKey;
    private String presignedUrl;
    private Long expiresIn;
}

