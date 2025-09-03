package com.collexus.backend.user;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.Set;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "tenant_key", nullable = false)
    @Builder.Default
    private String tenantKey = "demo";
    
    @Column(nullable = false)
    private String name;
    
    @Column(nullable = false, unique = true)
    private String email;
    
    @Column(nullable = false)
    private String password;
    
    @Column(nullable = false)
    private String phone;
    
    @Column(nullable = false)
    @Builder.Default
    private Boolean active = true;
    
    @ElementCollection(fetch = FetchType.EAGER)
    @Enumerated(EnumType.STRING)
    @CollectionTable(name = "user_roles", joinColumns = @JoinColumn(name = "user_id"))
    @Column(name = "role")
    private Set<Role> roles;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    @Builder.Default
    private UserStatus status = UserStatus.INVITED;
    
    @Column(name = "department_id")
    private Long departmentId;
    
    @Column(name = "created_by")
    private Long createdBy;
    
    // Faculty-specific fields
    @Column(name = "employee_code")
    private String employeeCode;
    
    @Column(name = "designation")
    private String designation;
    
    @Column(name = "experience_years")
    private Integer experienceYears;
    
    @Column(name = "is_hod_proposed")
    private Boolean isHodProposed = false;
    
    // Enhanced faculty profile fields
    @Column(name = "date_of_birth")
    private LocalDate dateOfBirth;
    
    @Column(name = "date_of_joining")
    private LocalDate dateOfJoining;
    
    @Column(name = "present_status")
    private String presentStatus;
    
    @Column(name = "number_of_promotions")
    private Integer numberOfPromotions;
    
    @Column(name = "academic_experience_years")
    private Integer academicExperienceYears;
    
    @Column(name = "industry_experience_years")
    private Integer industryExperienceYears;
    
    @Column(name = "total_experience_years")
    private Integer totalExperienceYears;
    
    // Academic achievements
    @Column(name = "international_journals_count")
    private Integer internationalJournalsCount;
    
    @Column(name = "conference_papers_count")
    private Integer conferencePapersCount;
    
    @Column(name = "national_journals_count")
    private Integer nationalJournalsCount;
    
    @Column(name = "books_book_chapters_count")
    private Integer booksBookChaptersCount;
    
    @Column(name = "conference_reviewer_count")
    private Integer conferenceReviewerCount;
    
    @Column(name = "nptel_certifications_count")
    private Integer nptelCertificationsCount;
    
    @Column(name = "patents_granted_count")
    private Integer patentsGrantedCount;
    
    @Column(name = "patents_published_count")
    private Integer patentsPublishedCount;
    
    @Column(name = "workshops_conducted_count")
    private Integer workshopsConductedCount;
    
    @Column(name = "workshops_attended_count")
    private Integer workshopsAttendedCount;
    
    @Column(name = "phd_supervised_count")
    private Integer phdSupervisedCount;
    
    @Column(name = "phd_supervising_count")
    private Integer phdSupervisingCount;
    
    @Column(name = "professional_memberships_count")
    private Integer professionalMembershipsCount;
    
    // Additional fields
    @Column(name = "photo_url")
    private String photoUrl;
    
    @Column(name = "signature_url")
    private String signatureUrl;
    
    @Column(name = "address_line1")
    private String addressLine1;
    
    @Column(name = "address_line2")
    private String addressLine2;
    
    @Column(name = "city")
    private String city;
    
    @Column(name = "state")
    private String state;
    
    @Column(name = "pincode")
    private String pincode;
    
    @Column(name = "orcid_id")
    private String orcidId;
    
    @Column(name = "google_scholar_id")
    private String googleScholarId;
    
    @Column(name = "linkedin_url")
    private String linkedinUrl;
    
    @Column(name = "research_interests", columnDefinition = "TEXT")
    private String researchInterests;
    
    @Column(name = "specializations", columnDefinition = "TEXT")
    private String specializations;
    
    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private OffsetDateTime createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private OffsetDateTime updatedAt;
    
    public enum UserStatus {
        ACTIVE, INVITED, INACTIVE
    }
    
    // Convenience methods for backward compatibility
    public Role getRole() {
        return roles != null && !roles.isEmpty() ? roles.iterator().next() : null;
    }
    
    public boolean isActive() {
        return status == UserStatus.ACTIVE;
    }
    
    public boolean hasRole(Role role) {
        return roles != null && roles.contains(role);
    }
    
    public boolean hasAnyRole(Role... roles) {
        if (this.roles == null) return false;
        for (Role role : roles) {
            if (this.roles.contains(role)) return true;
        }
        return false;
    }
    
    // Explicit getter methods for Spring Security
    public Long getId() { return this.id; }
    
    public String getName() { return this.name; }
    
    public String getEmail() { return this.email; }
    
    public String getPassword() { return this.password; }
    
    public String getPhone() { return this.phone; }
    
    public Set<Role> getRoles() { return this.roles; }
    
    public UserStatus getStatus() { return this.status; }
    
    public Long getDepartmentId() { return this.departmentId; }
    
    public String getDepartment() {
        // This is a convenience method to get department code
        // In a real implementation, you might want to inject DepartmentRepository
        if (departmentId == null) return null;
        
        // For now, return a simple mapping based on common department IDs
        // This should be replaced with actual department lookup
        switch (departmentId.intValue()) {
            case 1: return "CSE";
            case 2: return "ECE";
            case 3: return "EEE";
            case 4: return "ME";
            case 5: return "CE";
            case 6: return "BSH";
            case 7: return "MBA";
            case 8: return "MCA";
            case 9: return "PHARM";
            case 10: return "DIPLOMA";
            default: return "UNKNOWN";
        }
    }
    
    public Long getCreatedBy() { return this.createdBy; }
    
    public String getEmployeeCode() { return this.employeeCode; }
    
    public String getDesignation() { return this.designation; }
    
    public Integer getExperienceYears() { return this.experienceYears; }
    
    public Boolean getIsHodProposed() { return this.isHodProposed; }
    
    public LocalDate getDateOfBirth() { return this.dateOfBirth; }
    
    public LocalDate getDateOfJoining() { return this.dateOfJoining; }
    
    public String getPresentStatus() { return this.presentStatus; }
    
    public Integer getNumberOfPromotions() { return this.numberOfPromotions; }
    
    public Integer getAcademicExperienceYears() { return this.academicExperienceYears; }
    
    public Integer getIndustryExperienceYears() { return this.industryExperienceYears; }
    
    public Integer getTotalExperienceYears() { return this.totalExperienceYears; }
    
    public Integer getInternationalJournalsCount() { return this.internationalJournalsCount; }
    
    public Integer getConferencePapersCount() { return this.conferencePapersCount; }
    
    public Integer getNationalJournalsCount() { return this.nationalJournalsCount; }
    
    public Integer getBooksBookChaptersCount() { return this.booksBookChaptersCount; }
    
    public Integer getConferenceReviewerCount() { return this.conferenceReviewerCount; }
    
    public Integer getNptelCertificationsCount() { return this.nptelCertificationsCount; }
    
    public Integer getPatentsGrantedCount() { return this.patentsGrantedCount; }
    
    public Integer getPatentsPublishedCount() { return this.patentsPublishedCount; }
    
    public Integer getWorkshopsConductedCount() { return this.workshopsConductedCount; }
    
    public Integer getWorkshopsAttendedCount() { return this.workshopsAttendedCount; }
    
    public Integer getPhdSupervisedCount() { return this.phdSupervisedCount; }
    
    public Integer getPhdSupervisingCount() { return this.phdSupervisingCount; }
    
    public Integer getProfessionalMembershipsCount() { return this.professionalMembershipsCount; }
    
    public String getPhotoUrl() { return this.photoUrl; }
    
    public String getSignatureUrl() { return this.signatureUrl; }
    
    public String getAddressLine1() { return this.addressLine1; }
    
    public String getAddressLine2() { return this.addressLine2; }
    
    public String getCity() { return this.city; }
    
    public String getState() { return this.state; }
    
    public String getPincode() { return this.pincode; }
    
    public String getOrcidId() { return this.orcidId; }
    
    public String getGoogleScholarId() { return this.googleScholarId; }
    
    public String getLinkedinUrl() { return this.linkedinUrl; }
    
    public String getResearchInterests() { return this.researchInterests; }
    
    public String getSpecializations() { return this.specializations; }
    
    public void setEmployeeCode(String employeeCode) { this.employeeCode = employeeCode; }
    
    public void setDesignation(String designation) { this.designation = designation; }
    
    public void setExperienceYears(Integer experienceYears) { this.experienceYears = experienceYears; }
    
    public void setIsHodProposed(Boolean isHodProposed) { this.isHodProposed = isHodProposed; }
    
    public void setDateOfBirth(LocalDate dateOfBirth) { this.dateOfBirth = dateOfBirth; }
    
    public void setDateOfJoining(LocalDate dateOfJoining) { this.dateOfJoining = dateOfJoining; }
    
    public void setPresentStatus(String presentStatus) { this.presentStatus = presentStatus; }
    
    public void setNumberOfPromotions(Integer numberOfPromotions) { this.numberOfPromotions = numberOfPromotions; }
    
    public void setAcademicExperienceYears(Integer academicExperienceYears) { this.academicExperienceYears = academicExperienceYears; }
    
    public void setIndustryExperienceYears(Integer industryExperienceYears) { this.industryExperienceYears = industryExperienceYears; }
    
    public void setTotalExperienceYears(Integer totalExperienceYears) { this.totalExperienceYears = totalExperienceYears; }
    
    public void setInternationalJournalsCount(Integer internationalJournalsCount) { this.internationalJournalsCount = internationalJournalsCount; }
    
    public void setConferencePapersCount(Integer conferencePapersCount) { this.conferencePapersCount = conferencePapersCount; }
    
    public void setNationalJournalsCount(Integer nationalJournalsCount) { this.nationalJournalsCount = nationalJournalsCount; }
    
    public void setBooksBookChaptersCount(Integer booksBookChaptersCount) { this.booksBookChaptersCount = booksBookChaptersCount; }
    
    public void setConferenceReviewerCount(Integer conferenceReviewerCount) { this.conferenceReviewerCount = conferenceReviewerCount; }
    
    public void setNptelCertificationsCount(Integer nptelCertificationsCount) { this.nptelCertificationsCount = nptelCertificationsCount; }
    
    public void setPatentsGrantedCount(Integer patentsGrantedCount) { this.patentsGrantedCount = patentsGrantedCount; }
    
    public void setPatentsPublishedCount(Integer patentsPublishedCount) { this.patentsPublishedCount = patentsPublishedCount; }
    
    public void setWorkshopsConductedCount(Integer workshopsConductedCount) { this.workshopsConductedCount = workshopsConductedCount; }
    
    public void setWorkshopsAttendedCount(Integer workshopsAttendedCount) { this.workshopsAttendedCount = workshopsAttendedCount; }
    
    public void setPhdSupervisedCount(Integer phdSupervisedCount) { this.phdSupervisedCount = phdSupervisedCount; }
    
    public void setPhdSupervisingCount(Integer phdSupervisingCount) { this.phdSupervisingCount = phdSupervisingCount; }
    
    public void setProfessionalMembershipsCount(Integer professionalMembershipsCount) { this.professionalMembershipsCount = professionalMembershipsCount; }
    
    public void setPhotoUrl(String photoUrl) { this.photoUrl = photoUrl; }
    
    public void setSignatureUrl(String signatureUrl) { this.signatureUrl = signatureUrl; }
    
    public void setAddressLine1(String addressLine1) { this.addressLine1 = addressLine1; }
    
    public void setAddressLine2(String addressLine2) { this.addressLine2 = addressLine2; }
    
    public void setCity(String city) { this.city = city; }
    
    public void setState(String state) { this.state = state; }
    
    public void setPincode(String pincode) { this.pincode = pincode; }
    
    public void setOrcidId(String orcidId) { this.orcidId = orcidId; }
    
    public void setGoogleScholarId(String googleScholarId) { this.googleScholarId = googleScholarId; }
    
    public void setLinkedinUrl(String linkedinUrl) { this.linkedinUrl = linkedinUrl; }
    
    public void setResearchInterests(String researchInterests) { this.researchInterests = researchInterests; }
    
    public void setSpecializations(String specializations) { this.specializations = specializations; }
    
    public String getTenantKey() { return this.tenantKey; }
    
    public Boolean getActive() { return this.active; }
    
    public OffsetDateTime getCreatedAt() { return this.createdAt; }
    
    public OffsetDateTime getUpdatedAt() { return this.updatedAt; }
}
