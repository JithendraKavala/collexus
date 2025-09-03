package com.collexus.backend.profile;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "student_profiles")
@Data
@EqualsAndHashCode(callSuper = true)
public class StudentProfile extends BaseProfile {
    
    // Basic Academic Information
    @Column(unique = true)
    private String admissionNumber;
    
    @Column(unique = true)
    private String rollNumber;
    
    @Column(name = "course")
    private String course; // B.Tech, M.Tech, MBA, etc.
    
    @Column(name = "branch")
    private String branch;
    
    @Column(name = "semester")
    private Integer semester;
    
    @Column(name = "batch_year")
    private Integer batchYear;
    
    @Column(name = "section")
    private String section;
    
    // Personal Information
    @Column(name = "date_of_birth")
    private LocalDate dateOfBirth;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "gender")
    private Gender gender;
    
    @Column(name = "religion")
    private String religion;
    
    @Column(name = "nationality")
    private String nationality;
    
    @Column(name = "caste_category")
    private String casteCategory;
    
    @Column(name = "entrance_type")
    private String entranceType; // EAPCET, Management, Lateral, etc.
    
    @Column(name = "cet_rank")
    private Integer cetRank;
    
    @Column(name = "seat_type")
    private String seatType; // Convener/Management
    
    @Column(name = "last_studied_institute")
    private String lastStudiedInstitute;
    
    @Column(name = "date_of_joining")
    private LocalDate dateOfJoining;
    
    // Contact Information
    @Column(name = "phone_number")
    private String phoneNumber;
    
    @Column(name = "personal_email")
    private String personalEmail;
    
    @Column(name = "college_email")
    private String collegeEmail;
    
    @Column(name = "linkedin_profile")
    private String linkedinProfile;
    
    // Government IDs
    @Column(name = "aadhaar_number")
    private String aadhaarNumber;
    
    @Column(name = "abc_id")
    private String abcId;
    
    @Column(name = "bank_account_no")
    private String bankAccountNo;
    
    @Column(name = "ration_card_no")
    private String rationCardNo;
    
    // Financial & Hostel
    @Column(name = "reimbursement")
    private Boolean reimbursement;
    
    @Column(name = "hostel_needed")
    private Boolean hostelNeeded;
    
    @Column(name = "hostel_name")
    private String hostelName;
    
    @Column(name = "hostel_block")
    private String hostelBlock;
    
    @Column(name = "hostel_room_no")
    private String hostelRoomNo;
    
    // Address Information
    @Column(name = "correspondence_address", columnDefinition = "TEXT")
    private String correspondenceAddress;
    
    @Column(name = "permanent_address", columnDefinition = "TEXT")
    private String permanentAddress;
    
    // Parent Information
    @Column(name = "parent_father_name")
    private String parentFatherName;
    
    @Column(name = "parent_father_occupation")
    private String parentFatherOccupation;
    
    @Column(name = "parent_father_phone")
    private String parentFatherPhone;
    
    @Column(name = "parent_father_email")
    private String parentFatherEmail;
    
    @Column(name = "parent_mother_name")
    private String parentMotherName;
    
    @Column(name = "parent_mother_occupation")
    private String parentMotherOccupation;
    
    @Column(name = "parent_mother_phone")
    private String parentMotherPhone;
    
    @Column(name = "parent_mother_email")
    private String parentMotherEmail;
    
    @Column(name = "parent_annual_income")
    private Double parentAnnualIncome;
    
    // Guardian Information (Optional)
    @Column(name = "guardian_name")
    private String guardianName;
    
    @Column(name = "guardian_phone")
    private String guardianPhone;
    
    @Column(name = "guardian_address", columnDefinition = "TEXT")
    private String guardianAddress;
    
    // Education Records
    @OneToMany(mappedBy = "studentProfile", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<EducationRecord> educationRecords;
    
    // Documents
    @Column(name = "photo_url")
    private String photoUrl;
    
    @Column(name = "documents", columnDefinition = "jsonb")
    @JdbcTypeCode(SqlTypes.JSON)
    private List<DocumentInfo> documents;
    
    // Status
    @Enumerated(EnumType.STRING)
    @Column(name = "status")
    private StudentStatus status = StudentStatus.DRAFT;
    
    @Column(name = "is_public_profile")
    private Boolean isPublicProfile = false;
    
    // Enums
    public enum Gender {
        MALE, FEMALE, OTHER
    }
    
    public enum StudentStatus {
        DRAFT, ENROLLED, ACTIVE, INACTIVE, GRADUATED, DROPPED
    }
}

