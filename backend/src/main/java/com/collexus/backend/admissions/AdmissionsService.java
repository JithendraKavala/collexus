package com.collexus.backend.admissions;

import com.collexus.backend.admissions.dto.*;
import com.collexus.backend.user.Role;
import com.collexus.backend.user.User;
import com.collexus.backend.user.UserRepository;
import com.collexus.backend.profile.StudentProfile;
import com.collexus.backend.profile.StudentProfileRepository;
import com.collexus.backend.department.Department;
import com.collexus.backend.department.DepartmentRepository;
import com.collexus.backend.util.PasswordUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import com.collexus.backend.department.Branch;
import com.collexus.backend.department.BranchRepository;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class AdmissionsService {
    
    private final UserRepository userRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final DepartmentRepository departmentRepository;
    private final BranchRepository branchRepository;
    
    // Simple in-memory draft storage (in production, use a database table)
    private static final Map<String, List<StudentEnrollmentRequest>> draftStorage = new HashMap<>();
    
    // Helper method to generate draft key
    private String generateDraftKey(String tenantKey, Long actorUserId) {
        return tenantKey + ":" + actorUserId;
    }
    
    // Read real data from database for courses and branches
    public List<CourseBranchResponse> getCoursesBranches() {
        List<CourseBranchResponse> coursesBranches = new ArrayList<>();
        
        try {
            // Get all branches from database
            List<Branch> allBranches = branchRepository.findByTenantKeyOrderByName("demo");
            
            // Group branches by type (course)
            Map<String, List<Branch>> branchesByType = new HashMap<>();
            for (Branch branch : allBranches) {
                branchesByType.computeIfAbsent(branch.getType(), k -> new ArrayList<>()).add(branch);
            }
            
            // Create CourseBranchResponse for each type
            for (Map.Entry<String, List<Branch>> entry : branchesByType.entrySet()) {
                String courseType = entry.getKey();
                List<Branch> branches = entry.getValue();
                
                // Determine course code and name based on type
                String courseCode = getCourseCode(courseType);
                String courseName = getCourseName(courseType);
                
                // Convert branches to BranchResponse
                List<CourseBranchResponse.BranchResponse> branchResponses = new ArrayList<>();
                for (Branch branch : branches) {
                    branchResponses.add(CourseBranchResponse.BranchResponse.builder()
                        .branchCode(branch.getCode())
                        .branchName(branch.getName())
                        .hasIntermediate(isIntermediateRequired(courseType))
                        .maxSemesters(getMaxSemesters(courseType))
                        .build());
                }
                
                coursesBranches.add(CourseBranchResponse.builder()
                    .courseCode(courseCode)
                    .courseName(courseName)
                    .branches(branchResponses)
                    .build());
            }
            
            System.out.println("Successfully loaded " + coursesBranches.size() + " course types with " + allBranches.size() + " total branches from database");
            
        } catch (Exception e) {
            System.err.println("Error loading courses and branches from database: " + e.getMessage());
            e.printStackTrace();
            // Fallback to hardcoded data if database fails
            return getFallbackCoursesBranches();
        }
        
        return coursesBranches;
    }
    
    // Helper methods for course mapping
    private String getCourseCode(String type) {
        switch (type) {
            case "B.Tech": return "BTECH";
            case "M.Tech": return "MTECH";
            case "Diploma": return "DIPLOMA";
            case "Pharmacy": return "PHARMACY";
            default: return type.toUpperCase();
        }
    }
    
    private String getCourseName(String type) {
        switch (type) {
            case "B.Tech": return "B.Tech";
            case "M.Tech": return "M.Tech";
            case "Diploma": return "Diploma";
            case "Pharmacy": return "Pharmacy";
            default: return type;
        }
    }
    
    private boolean isIntermediateRequired(String type) {
        // B.Tech and M.Tech require intermediate, Diploma and Pharmacy don't
        return "B.Tech".equals(type) || "M.Tech".equals(type);
    }
    
    private int getMaxSemesters(String type) {
        switch (type) {
            case "B.Tech": return 8;  // 4 years * 2 semesters
            case "M.Tech": return 4;  // 2 years * 2 semesters
            case "Diploma": return 6; // 3 years * 2 semesters
            case "Pharmacy": return 8; // 4 years * 2 semesters
            default: return 8;
        }
    }
    
    // Fallback method with hardcoded data (used if database fails)
    private List<CourseBranchResponse> getFallbackCoursesBranches() {
        List<CourseBranchResponse> coursesBranches = new ArrayList<>();
        
        // B.Tech
        List<CourseBranchResponse.BranchResponse> btechBranches = new ArrayList<>();
        btechBranches.add(CourseBranchResponse.BranchResponse.builder()
            .branchCode("CSE")
            .branchName("Computer Science Engineering")
            .hasIntermediate(true)
            .maxSemesters(8)
            .build());
        btechBranches.add(CourseBranchResponse.BranchResponse.builder()
            .branchCode("ECE")
            .branchName("Electronics & Communication Engineering")
            .hasIntermediate(true)
            .maxSemesters(8)
            .build());
        
        coursesBranches.add(CourseBranchResponse.builder()
            .courseCode("BTECH")
            .courseName("B.Tech")
            .branches(btechBranches)
            .build());
        
        return coursesBranches;
    }
    
    public AdmissionsStatistics getStatistics(String tenantKey) {
        long totalStudents = studentProfileRepository.count();
        long totalFaculty = 0;
        long totalDepartments = 0;
        
        return AdmissionsStatistics.builder()
            .totalStudents(totalStudents)
            .totalFaculty(totalFaculty)
            .totalDepartments(totalDepartments)
            .build();
    }
    
    public List<StudentRecordResponse> getStudents(String tenantKey) {
        List<StudentProfile> profiles = studentProfileRepository.findAll();
        List<StudentRecordResponse> responses = new ArrayList<>();
        
        for (StudentProfile profile : profiles) {
            User user = profile.getUser();
            if (user != null && user.getTenantKey().equals(tenantKey)) {
                responses.add(StudentRecordResponse.builder()
                    .id(profile.getUserId())
                    .name(user.getName())
                    .email(user.getEmail())
                    .rollNumber(profile.getRollNumber())
                    .department(profile.getBranch())
                    .batchYear(profile.getBatchYear())
                    .semester(profile.getSemester())
                    .section("A")
                    .status(user.getStatus().name())
                    .hostelNeeded(profile.getHostelNeeded())
                    .build());
            }
        }
        
        return responses;
    }
    
    public List<FacultyRecordResponse> getFaculty(String tenantKey) {
        return new ArrayList<>();
    }
    
    public List<ProgramResponse> getPrograms() {
        List<ProgramResponse> programs = new ArrayList<>();
        
        programs.add(ProgramResponse.builder()
            .id(1L)
            .code("BTECH")
            .name("Bachelor of Technology")
            .duration(4)
            .type("UNDERGRADUATE")
            .build());
            
        programs.add(ProgramResponse.builder()
            .id(2L)
            .code("DIPLOMA")
            .name("Diploma")
            .duration(3)
            .type("UNDERGRADUATE")
            .build());
            
        programs.add(ProgramResponse.builder()
            .id(3L)
            .code("PHARMACY")
            .name("Pharmacy")
            .duration(4)
            .type("UNDERGRADUATE")
            .build());
            
        programs.add(ProgramResponse.builder()
            .id(4L)
            .code("MBA")
            .name("Master of Business Administration")
            .duration(2)
            .type("POSTGRADUATE")
            .build());
            
        return programs;
    }
    
    public List<DepartmentResponse> getDepartments(String tenantKey) {
        List<Department> departments = departmentRepository.findAll();
        List<DepartmentResponse> departmentResponses = new ArrayList<>();
        
        for (Department dept : departments) {
            departmentResponses.add(DepartmentResponse.builder()
                .id(dept.getId())
                .code(dept.getCode())
                .name(dept.getName())
                .hodUserId(dept.getHodUserId())
                .build());
        }
        
        return departmentResponses;
    }
    
    public List<BatchResponse> getBatches(String tenantKey, String departmentCode) {
        return new ArrayList<>();
    }
    
    public ValidationResponse validateStudentEnrollment(StudentEnrollmentRequest request, String tenantKey) {
        return ValidationResponse.builder()
            .isValid(true)
            .errors(new ArrayList<>())
            .duplicateWarnings(new ArrayList<>())
            .build();
    }
    
    public EnrollmentResponse enrollStudent(StudentEnrollmentRequest request, String tenantKey, Long actorUserId) {
        try {
            // Create user
            User user = User.builder()
                .tenantKey(tenantKey)
                .name(request.getFirstName() + " " + request.getLastName())
                .email(request.getPersonalEmail())
                .phone(request.getPhoneNumber())
                .status(User.UserStatus.ACTIVE)
                .createdBy(actorUserId)
                .build();
            
            // Set roles
            Set<Role> roles = new HashSet<>();
            roles.add(Role.STUDENT);
            user.setRoles(roles);
            
            // Generate temporary password
            String temporaryPassword = PasswordUtil.generateTemporaryPassword();
            user.setPassword(PasswordUtil.encodePassword(temporaryPassword));
            
            User savedUser = userRepository.save(user);
            
            // Create student profile with minimal required fields
            StudentProfile profile = new StudentProfile();
            profile.setUser(savedUser);
            profile.setAdmissionNumber(generateAdmissionNumber(tenantKey));
            profile.setRollNumber(generateRollNumber(tenantKey, request.getCourse(), request.getBranch()));
            profile.setSlug(generateSlug(request.getFirstName(), request.getLastName()));
            profile.setCourse(request.getCourse());
            profile.setBranch(request.getBranch());
            profile.setSemester(request.getSemester());
            profile.setBatchYear(request.getBatchYear());
            profile.setDateOfBirth(request.getDateOfBirth());
            profile.setGender(StudentProfile.Gender.valueOf(request.getGender()));
            profile.setPhoneNumber(request.getPhoneNumber());
            profile.setPersonalEmail(request.getPersonalEmail());
            profile.setAadhaarNumber(request.getAadhaarNumber());
            profile.setHostelNeeded(request.getHostelNeeded());
            profile.setParentFatherName(request.getParentFatherName());
            profile.setParentFatherPhone(request.getParentFatherPhone());
            profile.setParentMotherName(request.getParentMotherName());
            profile.setParentMotherPhone(request.getParentMotherPhone());
            profile.setParentAnnualIncome(request.getParentAnnualIncome());
            
            StudentProfile savedProfile = studentProfileRepository.save(profile);
            
            return EnrollmentResponse.builder()
                .userId(savedUser.getId())
                .profileId(savedProfile.getUserId())
                .rollNumber(savedProfile.getRollNumber())
                .slug(savedProfile.getSlug())
                .message("Student enrolled successfully")
                .success(true)
                .build();
                
        } catch (Exception e) {
            log.error("Error enrolling student: ", e);
            return EnrollmentResponse.builder()
                .userId(null)
                .profileId(null)
                .rollNumber(null)
                .slug(null)
                .message("Failed to enroll student: " + e.getMessage())
                .success(false)
                .build();
        }
    }
    
    public ValidationResponse validateFacultyEnrollment(FacultyEnrollmentRequest request, String tenantKey) {
        return ValidationResponse.builder()
            .isValid(true)
            .errors(new ArrayList<>())
            .duplicateWarnings(new ArrayList<>())
            .build();
    }
    
    public EnrollmentResponse enrollFaculty(FacultyEnrollmentRequest request, String tenantKey, Long actorUserId) {
        return EnrollmentResponse.builder()
            .userId(1L)
            .profileId(1L)
            .rollNumber("FAC-001")
            .slug("test-faculty")
            .message("Faculty enrolled successfully")
            .success(true)
            .build();
    }
    
    public void proposeHod(HodProposalRequest request, String tenantKey, Long actorUserId) {
        // Stub implementation
    }
    
    public void assignHod(Long facultyUserId, Long departmentId, String tenantKey, Long actorUserId) {
        // Stub implementation
    }
    
    public BulkImportResponse bulkImportStudents(BulkImportRequest request, String tenantKey, Long actorUserId) {
        return BulkImportResponse.builder()
            .totalRows(0)
            .successfulRows(0)
            .failedRows(0)
            .results(new ArrayList<>())
            .message("Bulk import completed")
            .build();
    }
    
    public BulkImportResponse bulkImportFaculty(BulkImportRequest request, String tenantKey, Long actorUserId) {
        return BulkImportResponse.builder()
            .totalRows(0)
            .successfulRows(0)
            .failedRows(0)
            .results(new ArrayList<>())
            .message("Bulk import completed")
            .build();
    }
    
    public UploadSignResponse getUploadSignUrl(UploadSignRequest request, String tenantKey) {
        return UploadSignResponse.builder()
            .uploadUrl("https://example.com/upload")
            .expiresIn(3600L)
            .build();
    }
    
    // Record Management Methods
    public StudentRecordResponse getStudentById(String tenantKey, Long studentId) {
        try {
            StudentProfile profile = studentProfileRepository.findById(studentId).orElse(null);
            if (profile == null) {
                return null;
            }
            
            User user = profile.getUser();
            if (user == null || !user.getTenantKey().equals(tenantKey)) {
                return null;
            }
            
            return StudentRecordResponse.builder()
                .id(profile.getUserId())
                .name(user.getName())
                .email(user.getEmail())
                .rollNumber(profile.getRollNumber())
                .department(profile.getBranch())
                .batchYear(profile.getBatchYear())
                .semester(profile.getSemester())
                .section(profile.getSection() != null ? profile.getSection() : "A")
                .status(user.getStatus().name())
                .hostelNeeded(profile.getHostelNeeded())
                .build();
        } catch (Exception e) {
            System.err.println("Error fetching student by ID: " + e.getMessage());
            return null;
        }
    }
    
    public StudentRecordResponse updateStudent(String tenantKey, Long studentId, StudentUpdateRequest request) {
        try {
            StudentProfile profile = studentProfileRepository.findById(studentId).orElse(null);
            if (profile == null) {
                return null;
            }
            
            User user = profile.getUser();
            if (user == null || !user.getTenantKey().equals(tenantKey)) {
                return null;
            }
            
            // Update user fields
            if (request.getName() != null) user.setName(request.getName());
            if (request.getEmail() != null) user.setEmail(request.getEmail());
            if (request.getStatus() != null) {
                // Convert string status to UserStatus
                try {
                    User.UserStatus userStatus = User.UserStatus.valueOf(request.getStatus());
                    user.setStatus(userStatus);
                } catch (IllegalArgumentException e) {
                    System.err.println("Invalid status: " + request.getStatus());
                }
            }
            
            // Update profile fields
            if (request.getRollNumber() != null) profile.setRollNumber(request.getRollNumber());
            if (request.getDepartment() != null) profile.setBranch(request.getDepartment());
            if (request.getBatchYear() != null) profile.setBatchYear(request.getBatchYear());
            if (request.getSemester() != null) profile.setSemester(request.getSemester());
            if (request.getHostelNeeded() != null) profile.setHostelNeeded(request.getHostelNeeded());
            
            // Save changes
            userRepository.save(user);
            studentProfileRepository.save(profile);
            
            return StudentRecordResponse.builder()
                .id(profile.getUserId())
                .name(user.getName())
                .email(user.getEmail())
                .rollNumber(profile.getRollNumber())
                .department(profile.getBranch())
                .batchYear(profile.getBatchYear())
                .semester(profile.getSemester())
                .section(profile.getSection() != null ? profile.getSection() : "A")
                .status(user.getStatus().name())
                .hostelNeeded(profile.getHostelNeeded())
                .build();
        } catch (Exception e) {
            System.err.println("Error updating student: " + e.getMessage());
            return null;
        }
    }
    
    public boolean deleteStudent(String tenantKey, Long studentId) {
        try {
            StudentProfile profile = studentProfileRepository.findById(studentId).orElse(null);
            if (profile == null) {
                return false;
            }
            
            User user = profile.getUser();
            if (user == null || !user.getTenantKey().equals(tenantKey)) {
                return false;
            }
            
            // Delete profile first, then user
            studentProfileRepository.delete(profile);
            userRepository.delete(user);
            
            return true;
        } catch (Exception e) {
            System.err.println("Error deleting student: " + e.getMessage());
            return false;
        }
    }
    
    public FacultyRecordResponse getFacultyById(String tenantKey, Long facultyId) {
        try {
            User user = userRepository.findById(facultyId).orElse(null);
            if (user == null || !user.getTenantKey().equals(tenantKey) || !user.hasRole(Role.TEACHER)) {
                return null;
            }
            
            return FacultyRecordResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .employeeCode(user.getEmployeeCode())
                .department(user.getDepartment())
                .designation(user.getDesignation())
                .experienceYears(user.getExperienceYears())
                .isHodProposed(user.getIsHodProposed())
                .status(user.getStatus().name())
                .build();
        } catch (Exception e) {
            System.err.println("Error fetching faculty by ID: " + e.getMessage());
            return null;
        }
    }
    
    public FacultyRecordResponse updateFaculty(String tenantKey, Long facultyId, FacultyUpdateRequest request) {
        try {
            User user = userRepository.findById(facultyId).orElse(null);
            if (user == null || !user.getTenantKey().equals(tenantKey) || !user.hasRole(Role.TEACHER)) {
                return null;
            }
            
            // Update user fields
            if (request.getName() != null) user.setName(request.getName());
            if (request.getEmail() != null) user.setEmail(request.getEmail());
            if (request.getEmployeeCode() != null) user.setEmployeeCode(request.getEmployeeCode());
            if (request.getDepartment() != null) {
                // Convert department code to department ID
                Long deptId = getDepartmentIdFromCode(request.getDepartment());
                user.setDepartmentId(deptId);
            }
            if (request.getDesignation() != null) user.setDesignation(request.getDesignation());
            if (request.getExperienceYears() != null) user.setExperienceYears(request.getExperienceYears());
            if (request.getStatus() != null) {
                // Convert string status to UserStatus
                try {
                    User.UserStatus userStatus = User.UserStatus.valueOf(request.getStatus());
                    user.setStatus(userStatus);
                } catch (IllegalArgumentException e) {
                    System.err.println("Invalid status: " + request.getStatus());
                }
            }
            
            // Save changes
            userRepository.save(user);
            
            return FacultyRecordResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .employeeCode(user.getEmployeeCode())
                .department(user.getDepartment())
                .designation(user.getDesignation())
                .experienceYears(user.getExperienceYears())
                .isHodProposed(user.getIsHodProposed())
                .status(user.getStatus().name())
                .build();
        } catch (Exception e) {
            System.err.println("Error updating faculty: " + e.getMessage());
            return null;
        }
    }
    
    public boolean deleteFaculty(String tenantKey, Long facultyId) {
        try {
            User user = userRepository.findById(facultyId).orElse(null);
            if (user == null || !user.getTenantKey().equals(tenantKey) || !user.hasRole(Role.TEACHER)) {
                return false;
            }
            
            userRepository.delete(user);
            return true;
        } catch (Exception e) {
            System.err.println("Error deleting faculty: " + e.getMessage());
            return false;
        }
    }
    
    public FacultyRecordResponse updateFacultyStatus(String tenantKey, Long facultyId, FacultyStatusUpdateRequest request) {
        try {
            User user = userRepository.findById(facultyId).orElse(null);
            if (user == null || !user.getTenantKey().equals(tenantKey) || !user.hasRole(Role.TEACHER)) {
                return null;
            }
            
            // Update status fields
            if (request.getStatus() != null) {
                // Convert string status to UserStatus
                try {
                    User.UserStatus userStatus = User.UserStatus.valueOf(request.getStatus());
                    user.setStatus(userStatus);
                } catch (IllegalArgumentException e) {
                    System.err.println("Invalid status: " + request.getStatus());
                }
            }
            if (request.getIsHodProposed() != null) user.setIsHodProposed(request.getIsHodProposed());
            
            // Save changes
            userRepository.save(user);
            
            return FacultyRecordResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .employeeCode(user.getEmployeeCode())
                .department(user.getDepartment())
                .designation(user.getDesignation())
                .experienceYears(user.getExperienceYears())
                .isHodProposed(user.getIsHodProposed())
                .status(user.getStatus().name())
                .build();
        } catch (Exception e) {
            System.err.println("Error updating faculty status: " + e.getMessage());
            return null;
        }
    }
    
    // Helper method to convert department code to ID
    private Long getDepartmentIdFromCode(String departmentCode) {
        switch (departmentCode) {
            case "CSE": return 1L;
            case "ECE": return 2L;
            case "EEE": return 3L;
            case "ME": return 4L;
            case "CE": return 5L;
            case "BSH": return 6L;
            case "MBA": return 7L;
            case "MCA": return 8L;
            default: return 1L; // Default to CSE
        }
    }
    
    private String generateAdmissionNumber(String tenantKey) {
        long count = studentProfileRepository.countByAdmissionNumberStartingWith(tenantKey + "-" + LocalDate.now().getYear());
        return String.format("%s-%d-%03d", tenantKey, LocalDate.now().getYear(), count + 1);
    }
    
    private String generateRollNumber(String tenantKey, String course, String branch) {
        long count = studentProfileRepository.countByRollNumberStartingWith(tenantKey + "-" + course + "-" + branch);
        return String.format("%s-%s-%s-%03d", tenantKey, course, branch, count + 1);
    }
    
    private String generateSlug(String firstName, String lastName) {
        return (firstName + "-" + lastName).toLowerCase().replaceAll("\\s+", "-");
    }
    
    // Draft Management Methods
    public EnrollmentResponse saveStudentDraft(StudentEnrollmentRequest request, String tenantKey, Long actorUserId) {
        try {
            String draftKey = generateDraftKey(tenantKey, actorUserId);
            List<StudentEnrollmentRequest> drafts = draftStorage.getOrDefault(draftKey, new ArrayList<>());
            
            // Generate a unique ID for the draft
            Long draftId = System.currentTimeMillis(); // Simple ID generation
            request.setId(draftId);
            request.setCreatedAt(LocalDateTime.now());
            
            drafts.add(request);
            draftStorage.put(draftKey, drafts);
            
            System.out.println("Saving student draft for tenant: " + tenantKey + ", actor: " + actorUserId + ", draftId: " + draftId);
            
            // Return success response using builder
            return EnrollmentResponse.builder()
                .success(true)
                .message("Student draft saved successfully")
                .build();
                
        } catch (Exception e) {
            System.err.println("Error saving student draft: " + e.getMessage());
            e.printStackTrace();
            
            // Return error response using builder
            return EnrollmentResponse.builder()
                .success(false)
                .message("Failed to save draft: " + e.getMessage())
                .build();
        }
    }
    
    public List<StudentEnrollmentRequest> getStudentDrafts(String tenantKey, Long actorUserId) {
        String draftKey = generateDraftKey(tenantKey, actorUserId);
        return draftStorage.getOrDefault(draftKey, new ArrayList<>());
    }
    
    public StudentEnrollmentRequest getStudentDraft(Long draftId, String tenantKey, Long actorUserId) {
        String draftKey = generateDraftKey(tenantKey, actorUserId);
        List<StudentEnrollmentRequest> drafts = draftStorage.get(draftKey);
        if (drafts != null) {
            return drafts.stream()
                .filter(draft -> draft.getId() != null && draft.getId().equals(draftId))
                .findFirst()
                .orElse(null);
        }
        return null;
    }
    
    public void deleteStudentDraft(Long draftId, String tenantKey, Long actorUserId) {
        String draftKey = generateDraftKey(tenantKey, actorUserId);
        List<StudentEnrollmentRequest> drafts = draftStorage.get(draftKey);
        if (drafts != null) {
            drafts.removeIf(draft -> draft.getId() != null && draft.getId().equals(draftId));
            if (drafts.isEmpty()) {
                draftStorage.remove(draftKey);
            }
        }
        log.info("Deleting student draft {} for tenant: {}, actor: {}", draftId, tenantKey, actorUserId);
    }
}
