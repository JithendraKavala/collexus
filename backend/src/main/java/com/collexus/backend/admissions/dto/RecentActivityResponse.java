package com.collexus.backend.admissions.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.OffsetDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RecentActivityResponse {
    private Long id;
    private String action;
    private String entityType;
    private String entityName;
    private String description;
    private OffsetDateTime timestamp;
    private String icon;
    private String color;
}














