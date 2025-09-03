package com.collexus.backend.department;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.OffsetDateTime;

@Entity
@Table(name = "courses")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Course {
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
    
    @Column(nullable = false)
    private String title;
    
    @Column(name = "branch_id", nullable = false)
    private Long branchId;
    
    @Column(name = "department_id", nullable = false)
    private Long departmentId;
    
    @Column(nullable = false)
    private Integer credits;
    
    @Column(nullable = false)
    private Integer semester;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    @Column(name = "course_type")
    private String courseType; // Theory, Lab, Project, etc.
    
    // New fields for comprehensive syllabus
    @Column(name = "regulation", length = 10)
    private String regulation; // e.g., "V20"
    
    @Column(name = "lectures")
    private Integer lectures; // L credits
    
    @Column(name = "tutorials")
    private Integer tutorials; // T credits
    
    @Column(name = "practicals")
    private Integer practicals; // P credits
    
    @Column(columnDefinition = "TEXT")
    private String courseOutcomes; // JSON string for COs
    
    @Column(columnDefinition = "TEXT")
    private String units; // JSON string for unit-wise breakdown
    
    @Column(columnDefinition = "TEXT")
    private String textbooks; // JSON string for textbooks
    
    @Column(columnDefinition = "TEXT")
    private String referenceBooks; // JSON string for reference books
    
    @Column(name = "is_active", nullable = false)
    @Builder.Default
    private Boolean isActive = true;
    
    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private OffsetDateTime createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private OffsetDateTime updatedAt;
    
    // Manual setters to ensure they're available
    public void setId(Long id) { this.id = id; }
    public void setTenantKey(String tenantKey) { this.tenantKey = tenantKey; }
    public void setCode(String code) { this.code = code; }
    public void setName(String name) { this.name = name; }
    public void setTitle(String title) { this.title = title; }
    public void setBranchId(Long branchId) { this.branchId = branchId; }
    public void setDepartmentId(Long departmentId) { this.departmentId = departmentId; }
    public void setCredits(Integer credits) { this.credits = credits; }
    public void setSemester(Integer semester) { this.semester = semester; }
    public void setDescription(String description) { this.description = description; }
    public void setCourseType(String courseType) { this.courseType = courseType; }
    public void setRegulation(String regulation) { this.regulation = regulation; }
    public void setLectures(Integer lectures) { this.lectures = lectures; }
    public void setTutorials(Integer tutorials) { this.tutorials = tutorials; }
    public void setPracticals(Integer practicals) { this.practicals = practicals; }
    public void setCourseOutcomes(String courseOutcomes) { this.courseOutcomes = courseOutcomes; }
    public void setUnits(String units) { this.units = units; }
    public void setTextbooks(String textbooks) { this.textbooks = textbooks; }
    public void setReferenceBooks(String referenceBooks) { this.referenceBooks = referenceBooks; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    
    // Manual getters since Lombok @Getter isn't working
    public Long getId() { return this.id; }
    public String getTenantKey() { return this.tenantKey; }
    public String getCode() { return this.code; }
    public String getName() { return this.name; }
    public String getTitle() { return this.title; }
    public Long getBranchId() { return this.branchId; }
    public Long getDepartmentId() { return this.departmentId; }
    public Integer getCredits() { return this.credits; }
    public Integer getSemester() { return this.semester; }
    public String getDescription() { return this.description; }
    public String getCourseType() { return this.courseType; }
    public String getRegulation() { return this.regulation; }
    public Integer getLectures() { return this.lectures; }
    public Integer getTutorials() { return this.tutorials; }
    public Integer getPracticals() { return this.practicals; }
    public String getCourseOutcomes() { return this.courseOutcomes; }
    public String getUnits() { return this.units; }
    public String getTextbooks() { return this.textbooks; }
    public String getReferenceBooks() { return this.referenceBooks; }
    public Boolean getIsActive() { return this.isActive; }
    public OffsetDateTime getCreatedAt() { return this.createdAt; }
    public OffsetDateTime getUpdatedAt() { return this.updatedAt; }
}
