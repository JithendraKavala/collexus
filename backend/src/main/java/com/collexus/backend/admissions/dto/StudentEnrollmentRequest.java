package com.collexus.backend.admissions.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Data
public class StudentEnrollmentRequest {
    
    // Draft ID for management
    private Long id;
    
    // Draft metadata
    private LocalDateTime createdAt;
    
    // Basic Academic Information
    private String admissionNumber; // Auto-generated if blank
    
    private String rollNumber; // System generated, but allow override for migration
    
    @NotBlank(message = "First name is required")
    @Size(max = 100, message = "First name cannot exceed 100 characters")
    private String firstName;
    
    @Size(max = 100, message = "Middle name cannot exceed 100 characters")
    private String middleName;
    
    @NotBlank(message = "Last name is required")
    @Size(max = 100, message = "Last name cannot exceed 100 characters")
    private String lastName;
    
    @NotBlank(message = "Course is required")
    private String course; // B.Tech, M.Tech, Pharmacy, Diploma
    
    @NotBlank(message = "Branch is required")
    private String branch;
    
    @NotNull(message = "Semester is required")
    @Min(value = 1, message = "Semester must be at least 1")
    @Max(value = 10, message = "Semester cannot exceed 10")
    private Integer semester;
    
    @NotNull(message = "Batch year is required")
    @Min(value = 2000, message = "Batch year must be at least 2000")
    @Max(value = 2030, message = "Batch year cannot exceed 2030")
    private Integer batchYear;
    
    private String section;
    
    // Intermediate Education (Not applicable for Diploma)
    private Boolean hasIntermediate = true;
    
    private String intermediateBoard;
    private String intermediateHtNo;
    private Integer intermediateYearOfPass;
    private String intermediateInstitute;
    private Integer intermediateMaxMarks;
    private Integer intermediateObtainedMarks;
    private Double intermediatePercentage;
    private String intermediateDocumentUrl;
    
    // Personal Information
    @NotNull(message = "Date of birth is required")
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate dateOfBirth;
    
    @NotBlank(message = "Gender is required")
    @Pattern(regexp = "^(MALE|FEMALE|OTHER)$", message = "Gender must be MALE, FEMALE, or OTHER")
    private String gender;
    
    private String religion;
    
    @NotBlank(message = "Nationality is required")
    private String nationality;
    
    private String casteCategory;
    
    @NotBlank(message = "Entrance type is required")
    private String entranceType; // EAPCET, Management, Lateral, etc.
    
    private Integer cetRank;
    
    @NotBlank(message = "Seat type is required")
    private String seatType; // Convener/Management
    
    private String lastStudiedInstitute;
    
    @NotNull(message = "Date of joining is required")
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate dateOfJoining;
    
    // Contact Information
    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "^[0-9]{10}$", message = "Phone number must be 10 digits")
    private String phoneNumber;
    
    @NotBlank(message = "Personal email is required")
    @Email(message = "Personal email must be valid")
    private String personalEmail;
    
    private String linkedinProfile;
    
    // Government IDs
    @NotBlank(message = "Aadhaar number is required")
    @Pattern(regexp = "^[0-9]{12}$", message = "Aadhaar number must be 12 digits")
    private String aadhaarNumber;
    
    private String abcId;
    
    private String bankAccountNo;
    
    private String rationCardNo;
    
    // Financial & Hostel
    private Boolean reimbursement = false;
    
    @NotNull(message = "Hostel needed flag is required")
    private Boolean hostelNeeded;
    
    private String hostelName;
    
    private String hostelBlock;
    
    private String hostelRoomNo;
    
    // Address Information
    private AddressRequest correspondenceAddress;
    
    private AddressRequest permanentAddress;
    
    private Boolean sameAsCorrespondence = false;
    
    // Parent Information
    @NotBlank(message = "Father's name is required")
    private String parentFatherName;
    
    private String parentFatherOccupation;
    
    @NotBlank(message = "Father's phone is required")
    @Pattern(regexp = "^[0-9]{10}$", message = "Father's phone must be 10 digits")
    private String parentFatherPhone;
    
    @Email(message = "Father's email must be valid")
    private String parentFatherEmail;
    
    @NotBlank(message = "Mother's name is required")
    private String parentMotherName;
    
    private String parentMotherOccupation;
    
    @NotBlank(message = "Mother's phone is required")
    @Pattern(regexp = "^[0-9]{10}$", message = "Mother's phone must be 10 digits")
    private String parentMotherPhone;
    
    @Email(message = "Mother's email must be valid")
    private String parentMotherEmail;
    
    @NotNull(message = "Annual income is required")
    @Min(value = 0, message = "Annual income cannot be negative")
    private Double parentAnnualIncome;
    
    // Guardian Information (Optional)
    private String guardianName;
    
    @Pattern(regexp = "^[0-9]{10}$", message = "Guardian phone must be 10 digits")
    private String guardianPhone;
    
    private String guardianAddress;
    
    // Education Records
    @NotEmpty(message = "At least one education record is required")
    @Size(min = 1, max = 5, message = "Education records must be between 1 and 5")
    private List<EducationRecordRequest> educationRecords;
    
    // Documents
    private String photoUrl;
    
    // Validation and Draft
    private Boolean isDraft = true;
    
    @Data
    public static class EducationRecordRequest {
        @NotBlank(message = "Qualification is required")
        private String qualification; // SSC, Inter, Diploma, etc.
        
        private String board;
        
        private String htNo;
        
        @NotNull(message = "Year of pass is required")
        @Min(value = 1990, message = "Year of pass must be at least 1990")
        @Max(value = 2030, message = "Year of pass cannot exceed 2030")
        private Integer yearOfPass;
        
        private String institute;
        
        @NotNull(message = "Maximum marks is required")
        @Min(value = 1, message = "Maximum marks must be at least 1")
        private Integer maxMarks;
        
        @NotNull(message = "Obtained marks is required")
        @Min(value = 0, message = "Obtained marks cannot be negative")
        private Integer obtainedMarks;
        
        private Double percentage;
        
        private Double gradePoints;
        
        private String documentUrl;
    }
}
