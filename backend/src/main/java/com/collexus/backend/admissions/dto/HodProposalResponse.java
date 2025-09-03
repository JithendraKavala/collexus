package com.collexus.backend.admissions.dto;

import lombok.Data;
import lombok.Builder;
import java.time.OffsetDateTime;

@Data
@Builder
public class HodProposalResponse {
    private Long id;
    private Long facultyUserId;
    private String facultyName;
    private String facultyEmail;
    private Long departmentId;
    private String departmentName;
    private String departmentCode;
    private String reason;
    private String status; // PROPOSED, APPROVED, REJECTED
    private OffsetDateTime proposedAt;
    private OffsetDateTime reviewedAt;
    private Long reviewedBy;
    private String reviewerName;
}

