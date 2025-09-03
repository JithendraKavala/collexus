package com.collexus.backend.department;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.Data;
import lombok.Builder;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.OffsetDateTime;

@Entity
@Table(name = "branches")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Branch {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "tenant_key", nullable = false)
    private String tenantKey;
    
    @Column(name = "code", nullable = false, unique = true)
    private String code;
    
    @Column(name = "name", nullable = false)
    private String name;
    
    @Column(name = "type", nullable = false)
    private String type;
    
    @Column(name = "duration", nullable = false)
    private Integer duration;
    
                    @JsonBackReference
                @ManyToOne(fetch = FetchType.LAZY)
                @JoinColumn(name = "department_id", nullable = false)
                private Department department;
    
    @Column(name = "description")
    private String description;
    
    @Column(name = "is_active", nullable = false)
    private Boolean isActive;
    
    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private OffsetDateTime createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private OffsetDateTime updatedAt;
    
    // Manual getters and setters for Lombok compatibility
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getTenantKey() { return tenantKey; }
    public void setTenantKey(String tenantKey) { this.tenantKey = tenantKey; }
    
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    
    public Integer getDuration() { return duration; }
    public void setDuration(Integer duration) { this.duration = duration; }
    
    public Department getDepartment() { return department; }
    public void setDepartment(Department department) { this.department = department; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    
    public Boolean getIsActive() { return isActive; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    
    public OffsetDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(OffsetDateTime createdAt) { this.createdAt = createdAt; }
    
    public OffsetDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(OffsetDateTime updatedAt) { this.updatedAt = updatedAt; }
    
    // Convenience method to get department ID
    public Long getDepartmentId() {
        return department != null ? department.getId() : null;
    }
    
    // Convenience method to get department name
    public String getDepartmentName() {
        return department != null ? department.getName() : null;
    }
    
    // Builder method for compatibility
    public static BranchBuilder builder() {
        return new BranchBuilder();
    }
    
    public static class BranchBuilder {
        private Long id;
        private String tenantKey;
        private String code;
        private String name;
        private String type;
        private Integer duration;
        private Department department;
        private String description;
        private Boolean isActive;
        private OffsetDateTime createdAt;
        private OffsetDateTime updatedAt;
        
        public BranchBuilder id(Long id) { this.id = id; return this; }
        public BranchBuilder tenantKey(String tenantKey) { this.tenantKey = tenantKey; return this; }
        public BranchBuilder code(String code) { this.code = code; return this; }
        public BranchBuilder name(String name) { this.name = name; return this; }
        public BranchBuilder type(String type) { this.type = type; return this; }
        public BranchBuilder duration(Integer duration) { this.duration = duration; return this; }
        public BranchBuilder department(Department department) { this.department = department; return this; }
        public BranchBuilder description(String description) { this.description = description; return this; }
        public BranchBuilder isActive(Boolean isActive) { this.isActive = isActive; return this; }
        public BranchBuilder createdAt(OffsetDateTime createdAt) { this.createdAt = createdAt; return this; }
        public BranchBuilder updatedAt(OffsetDateTime updatedAt) { this.updatedAt = updatedAt; return this; }
        
        public Branch build() {
            Branch branch = new Branch();
            branch.setId(id);
            branch.setTenantKey(tenantKey);
            branch.setCode(code);
            branch.setName(name);
            branch.setType(type);
            branch.setDuration(duration);
            branch.setDepartment(department);
            branch.setDescription(description);
            branch.setIsActive(isActive);
            branch.setCreatedAt(createdAt);
            branch.setUpdatedAt(updatedAt);
            return branch;
        }
    }
}
