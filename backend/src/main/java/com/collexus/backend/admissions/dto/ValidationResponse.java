package com.collexus.backend.admissions.dto;

import lombok.Data;
import lombok.Builder;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import java.util.List;
import java.util.Map;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ValidationResponse {
    private Boolean isValid;
    private List<String> errors;
    private List<DuplicateWarning> duplicateWarnings;
    private Map<String, Object> metadata;
    
    public Boolean getIsValid() {
        return isValid;
    }
    
    public List<String> getErrors() {
        return errors;
    }
    
    @Data
    @Builder
    @AllArgsConstructor
    @NoArgsConstructor
    public static class DuplicateWarning {
        private String field;
        private String value;
        private String message;
        private Double confidence;
        private Long existingUserId;
    }
}
