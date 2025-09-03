package com.collexus.backend.department;

import com.collexus.backend.user.User;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "departments")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Department {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "tenant_key", nullable = false)
    @Builder.Default
    private String tenantKey = "demo";
    
    @Column(nullable = false, unique = true)
    private String code;
    
    @Column(nullable = false)
    private String name;
    
                    @JsonManagedReference("department-hod")
                @ManyToOne(fetch = FetchType.LAZY)
                @JoinColumn(name = "hod_user_id")
                private User hodUser;
    
                    @JsonManagedReference
                @OneToMany(mappedBy = "department", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
                private List<Branch> branches = new ArrayList<>();
    
    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private OffsetDateTime createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private OffsetDateTime updatedAt;
    
    // Helper methods for managing branches
    public void addBranch(Branch branch) {
        branches.add(branch);
        branch.setDepartment(this);
    }
    
    public void removeBranch(Branch branch) {
        branches.remove(branch);
        branch.setDepartment(null);
    }
    
    // Manual getters and setters for Lombok compatibility
    public Long getId() { return this.id; }
    public void setId(Long id) { this.id = id; }
    
    public String getTenantKey() { return this.tenantKey; }
    public void setTenantKey(String tenantKey) { this.tenantKey = tenantKey; }
    
    public String getCode() { return this.code; }
    public void setCode(String code) { this.code = code; }
    
    public String getName() { return this.name; }
    public void setName(String name) { this.name = name; }
    
    public User getHodUser() { return this.hodUser; }
    public void setHodUser(User hodUser) { this.hodUser = hodUser; }
    
    public List<Branch> getBranches() { return this.branches; }
    public void setBranches(List<Branch> branches) { this.branches = branches; }
    
    public OffsetDateTime getCreatedAt() { return this.createdAt; }
    public void setCreatedAt(OffsetDateTime createdAt) { this.createdAt = createdAt; }
    
    public OffsetDateTime getUpdatedAt() { return this.updatedAt; }
    public void setUpdatedAt(OffsetDateTime updatedAt) { this.updatedAt = updatedAt; }
    
    // Convenience method to get HOD user ID
    public Long getHodUserId() {
        return hodUser != null ? hodUser.getId() : null;
    }
    
    // Convenience method to get HOD name
    public String getHodName() {
        return hodUser != null ? hodUser.getName() : null;
    }
    
    // Convenience method to get total branches count
    public int getTotalBranches() {
        return branches != null ? branches.size() : 0;
    }
    
    // Convenience method to get active branches count
    public int getActiveBranches() {
        if (branches == null) return 0;
        return (int) branches.stream()
            .filter(branch -> branch.getIsActive() != null && branch.getIsActive())
            .count();
    }
}

