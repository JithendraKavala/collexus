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
public class ProgramResponse {
    private Long id;
    private String code;
    private String type; // UG or PG
    private String name;
    private String description;
    private Integer duration; // in years
    private List<String> branches;
}

