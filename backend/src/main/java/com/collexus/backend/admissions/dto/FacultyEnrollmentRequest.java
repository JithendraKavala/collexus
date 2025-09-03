package com.collexus.backend.admissions.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Data;

import jakarta.validation.constraints.*;
import java.time.LocalDate;
import java.util.List;

@Data
public class FacultyEnrollmentRequest {
    
    // Identity
    @NotBlank(message = "Name is required")
    @Size(max = 150, message = "Name must be less than 150 characters")
    private String name;
    
    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;
    
    @NotBlank(message = "Phone is required")
    @Pattern(regexp = "^[0-9]{10,15}$", message = "Phone must be 10-15 digits")
    private String phone;
    
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate dateOfBirth;
    
    // Employment
    @NotBlank(message = "Department code is required")
    private String departmentCode;
    
    @NotBlank(message = "Designation is required")
    private String designation;
    
    @NotBlank(message = "Highest qualification is required")
    private String highestQualification;
    
    @NotEmpty(message = "At least one specialization is required")
    private List<String> specializations;
    
    @NotNull(message = "Experience years is required")
    @Min(value = 0, message = "Experience years must be 0 or greater")
    @Max(value = 50, message = "Experience years must be 50 or less")
    private Integer experienceYears;
    
    @NotNull(message = "Joining date is required")
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate joiningDate;
    
    // Academic/Research
    private List<String> researchInterests;
    
    @Min(value = 0, message = "Publications count must be 0 or greater")
    private Integer publicationsCount;
    
    private String orcidId;
    private String googleScholarId;
    private String linkedinUrl;
    
    // Address (optional)
    private String addressLine1;
    private String addressLine2;
    private String city;
    private String state;
    private String pincode;
    
    // Documents
    private String photoUrl;
    private List<String> documents;
    
    // HOD Proposal
    private Boolean proposeAsHod = false;
    
    // Idempotency
    private String idempotencyKey;
}

