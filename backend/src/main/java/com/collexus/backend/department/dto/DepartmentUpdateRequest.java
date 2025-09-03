package com.collexus.backend.department.dto;

public class DepartmentUpdateRequest {
    private String code;
    private String name;
    private Long hodUserId;
    
    public DepartmentUpdateRequest() {}
    
    public DepartmentUpdateRequest(String code, String name, Long hodUserId) {
        this.code = code;
        this.name = name;
        this.hodUserId = hodUserId;
    }
    
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public Long getHodUserId() { return hodUserId; }
    public void setHodUserId(Long hodUserId) { this.hodUserId = hodUserId; }
}
