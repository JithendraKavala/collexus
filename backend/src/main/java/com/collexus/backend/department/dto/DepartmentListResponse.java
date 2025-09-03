package com.collexus.backend.department.dto;

import java.time.OffsetDateTime;
import java.util.List;

public class DepartmentListResponse {
    private Long id;
    private String tenantKey;
    private String code;
    private String name;
    private Long hodUserId;
    private String hodName;
    private int totalBranches;
    private int totalCourses;
    private OffsetDateTime createdAt;
    private OffsetDateTime updatedAt;
    
    public DepartmentListResponse() {}
    
    public DepartmentListResponse(Long id, String tenantKey, String code, String name, 
                                Long hodUserId, String hodName, int totalBranches, 
                                int totalCourses, OffsetDateTime createdAt, OffsetDateTime updatedAt) {
        this.id = id;
        this.tenantKey = tenantKey;
        this.code = code;
        this.name = name;
        this.hodUserId = hodUserId;
        this.hodName = hodName;
        this.totalBranches = totalBranches;
        this.totalCourses = totalCourses;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getTenantKey() { return tenantKey; }
    public void setTenantKey(String tenantKey) { this.tenantKey = tenantKey; }
    
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public Long getHodUserId() { return hodUserId; }
    public void setHodUserId(Long hodUserId) { this.hodUserId = hodUserId; }
    
    public String getHodName() { return hodName; }
    public void setHodName(String hodName) { this.hodName = hodName; }
    
    public int getTotalBranches() { return totalBranches; }
    public void setTotalBranches(int totalBranches) { this.totalBranches = totalBranches; }
    
    public int getTotalCourses() { return totalCourses; }
    public void setTotalCourses(int totalCourses) { this.totalCourses = totalCourses; }
    
    public OffsetDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(OffsetDateTime createdAt) { this.createdAt = createdAt; }
    
    public OffsetDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(OffsetDateTime updatedAt) { this.updatedAt = updatedAt; }
}






