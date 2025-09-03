package com.collexus.backend.profile;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.List;

@Entity
@Table(name = "teacher_profiles")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TeacherProfile {
    @Id
    @Column(name = "user_id")
    private Long userId;
    
    @OneToOne(fetch = FetchType.LAZY)
    @MapsId
    @JoinColumn(name = "user_id")
    private com.collexus.backend.user.User user;
    
    @Column(name = "employee_code", unique = true)
    private String employeeCode;
    
    @Column(nullable = false)
    private String slug;
    
    @Column(name = "department_id", nullable = false)
    private Long departmentId;
    
    @Column(nullable = false)
    private String designation;
    
    @Column(name = "highest_qualification", nullable = false)
    private String highestQualification;
    
    @ElementCollection
    @CollectionTable(name = "teacher_specializations", joinColumns = @JoinColumn(name = "user_id"))
    @Column(name = "specialization")
    private List<String> specializations;
    
    @Column(name = "experience_years", nullable = false)
    private Integer experienceYears;
    
    @Column(name = "joining_date", nullable = false)
    private LocalDate joiningDate;
    
    @ElementCollection
    @CollectionTable(name = "teacher_research_interests", joinColumns = @JoinColumn(name = "user_id"))
    @Column(name = "research_interest")
    private List<String> researchInterests;
    
    @Column(name = "publications_count")
    private Integer publicationsCount;
    
    @Column(name = "photo_url")
    private String photoUrl;
    
    @ElementCollection
    @CollectionTable(name = "teacher_documents", joinColumns = @JoinColumn(name = "user_id"))
    @Column(name = "document_url")
    private List<String> documents;
    
    @Column(name = "is_hod_proposed", nullable = false)
    @Builder.Default
    private Boolean isHodProposed = false;
    
    @Column(name = "is_public_profile", nullable = false)
    @Builder.Default
    private Boolean isPublicProfile = false;
    
    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private OffsetDateTime createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private OffsetDateTime updatedAt;
}

