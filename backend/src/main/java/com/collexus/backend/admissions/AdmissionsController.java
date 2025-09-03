package com.collexus.backend.admissions;

import com.collexus.backend.admissions.dto.*;
import com.collexus.backend.user.Role;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;
import java.util.ArrayList;
import java.time.OffsetDateTime;
import com.collexus.backend.user.User;
import com.collexus.backend.profile.StudentProfile;
import com.collexus.backend.profile.StudentProfileRepository;
import com.collexus.backend.security.JwtService;
import com.collexus.backend.audit.AuditLog;
import com.collexus.backend.audit.AuditLogRepository;

@RestController
@RequestMapping("/api/admissions")
@RequiredArgsConstructor
@Slf4j
public class AdmissionsController {
    
    private final AdmissionsService admissionsService;
    private final StudentProfileRepository studentProfileRepository;
    private final AuditLogRepository auditLogRepository;
    
    // Reference Data
    @GetMapping("/departments")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<List<DepartmentResponse>> getDepartments(Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        List<DepartmentResponse> departments = admissionsService.getDepartments(tenantKey);
        return ResponseEntity.ok(departments);
    }
    
    @GetMapping("/statistics")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<AdmissionsStatistics> getStatistics(Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        AdmissionsStatistics statistics = admissionsService.getStatistics(tenantKey);
        return ResponseEntity.ok(statistics);
    }
    
    @GetMapping("/recent-activity")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<List<RecentActivityResponse>> getRecentActivity(Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        Long userId = getUserId(authentication);
        List<RecentActivityResponse> activities = getRecentActivityForUser(tenantKey, userId);
        return ResponseEntity.ok(activities);
    }
    
    @GetMapping("/students")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<List<StudentRecordResponse>> getStudents(Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        List<StudentRecordResponse> students = admissionsService.getStudents(tenantKey);
        return ResponseEntity.ok(students);
    }
    
    @GetMapping("/faculty")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<List<FacultyRecordResponse>> getFaculty(Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        List<FacultyRecordResponse> faculty = admissionsService.getFaculty(tenantKey);
        return ResponseEntity.ok(faculty);
    }
    
    @GetMapping("/programs")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<List<ProgramResponse>> getPrograms() {
        List<ProgramResponse> programs = admissionsService.getPrograms();
        return ResponseEntity.ok(programs);
    }
    
    @GetMapping("/courses-branches")
    public ResponseEntity<List<CourseBranchResponse>> getCoursesBranches() {
        try {
            List<CourseBranchResponse> programs = admissionsService.getCoursesBranches();
            return ResponseEntity.ok(programs);
        } catch (Exception e) {
            System.err.println("Error fetching programs and branches: " + e.getMessage());
            // Fallback to hardcoded data if database fails
            return ResponseEntity.ok(getFallbackProgramsData());
        }
    }
    
    private List<CourseBranchResponse> getFallbackProgramsData() {
        List<CourseBranchResponse> programs = new ArrayList<>();
        
        // B.Tech Programs
        CourseBranchResponse btech = new CourseBranchResponse();
        btech.setCourseCode("BTECH");
        btech.setCourseName("B.Tech");
        
        List<CourseBranchResponse.BranchResponse> btechBranches = new ArrayList<>();
        btechBranches.add(createBranchResponse("CSE", "Computer Science Engineering", true, 8));
        btechBranches.add(createBranchResponse("CST", "Computer Science & Technology", true, 8));
        btechBranches.add(createBranchResponse("AIML", "Artificial Intelligence & Machine Learning", true, 8));
        btechBranches.add(createBranchResponse("CAI", "Computer Applications & Information", true, 8));
        btechBranches.add(createBranchResponse("ECE", "Electronics & Communication Engineering", true, 8));
        btechBranches.add(createBranchResponse("EEE", "Electrical & Electronics Engineering", true, 8));
        btechBranches.add(createBranchResponse("MECH", "Mechanical Engineering", true, 8));
        btechBranches.add(createBranchResponse("CIVIL", "Civil Engineering", true, 8));
        btechBranches.add(createBranchResponse("IT", "Information Technology", true, 8));
        
        btech.setBranches(btechBranches);
        programs.add(btech);
        
        // Diploma Programs
        CourseBranchResponse diploma = new CourseBranchResponse();
        diploma.setCourseCode("DIPLOMA");
        diploma.setCourseName("Diploma");
        
        List<CourseBranchResponse.BranchResponse> diplomaBranches = new ArrayList<>();
        diplomaBranches.add(createBranchResponse("CSE", "Computer Science Engineering", true, 6));
        diplomaBranches.add(createBranchResponse("ECE", "Electronics & Communication Engineering", true, 6));
        diplomaBranches.add(createBranchResponse("EEE", "Electrical & Electronics Engineering", true, 6));
        diplomaBranches.add(createBranchResponse("MECH", "Mechanical Engineering", true, 6));
        
        diploma.setBranches(diplomaBranches);
        programs.add(diploma);
        
        // MBA Program
        CourseBranchResponse mba = new CourseBranchResponse();
        mba.setCourseCode("MBA");
        mba.setCourseName("MBA");
        
        List<CourseBranchResponse.BranchResponse> mbaBranches = new ArrayList<>();
        mbaBranches.add(createBranchResponse("GENERAL", "General Management", false, 4));
        
        mba.setBranches(mbaBranches);
        programs.add(mba);
        
        // Pharmacy Program
        CourseBranchResponse pharmacy = new CourseBranchResponse();
        pharmacy.setCourseCode("PHARMACY");
        pharmacy.setCourseName("Pharmacy");
        
        List<CourseBranchResponse.BranchResponse> pharmacyBranches = new ArrayList<>();
        pharmacyBranches.add(createBranchResponse("B.PHARM", "Bachelor of Pharmacy", false, 8));
        
        pharmacy.setBranches(pharmacyBranches);
        programs.add(pharmacy);
        
        return programs;
    }
    
    private CourseBranchResponse.BranchResponse createBranchResponse(String code, String name, boolean hasIntermediate, int maxSemesters) {
        CourseBranchResponse.BranchResponse branch = new CourseBranchResponse.BranchResponse();
        branch.setBranchCode(code);
        branch.setBranchName(name);
        branch.setHasIntermediate(hasIntermediate);
        branch.setMaxSemesters(maxSemesters);
        return branch;
    }
    
    @GetMapping("/batches")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<List<BatchResponse>> getBatches(
            @RequestParam String departmentCode,
            Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        List<BatchResponse> batches = admissionsService.getBatches(tenantKey, departmentCode);
        return ResponseEntity.ok(batches);
    }
    
    // Student Enrollment
    @PostMapping("/enrollments/students/validate")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<ValidationResponse> validateStudentEnrollment(
            @Valid @RequestBody StudentEnrollmentRequest request,
            Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        ValidationResponse response = admissionsService.validateStudentEnrollment(request, tenantKey);
        return ResponseEntity.ok(response);
    }
    
    @PostMapping("/enrollments/students/commit")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<EnrollmentResponse> enrollStudent(
            @Valid @RequestBody StudentEnrollmentRequest request,
            Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        Long actorUserId = getUserId(authentication);
        EnrollmentResponse response = admissionsService.enrollStudent(request, tenantKey, actorUserId);
        return ResponseEntity.ok(response);
    }
    
    // Draft Management
    @PostMapping("/enrollments/students/draft")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<EnrollmentResponse> saveStudentDraft(
            @Valid @RequestBody StudentEnrollmentRequest request,
            Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        Long actorUserId = getUserId(authentication);
        EnrollmentResponse response = admissionsService.saveStudentDraft(request, tenantKey, actorUserId);
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/enrollments/students/drafts")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<List<StudentEnrollmentRequest>> getStudentDrafts(
            Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        Long actorUserId = getUserId(authentication);
        List<StudentEnrollmentRequest> drafts = admissionsService.getStudentDrafts(tenantKey, actorUserId);
        return ResponseEntity.ok(drafts);
    }
    
    @GetMapping("/enrollments/students/draft/{draftId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<StudentEnrollmentRequest> getStudentDraft(
            @PathVariable Long draftId,
            Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        Long actorUserId = getUserId(authentication);
        StudentEnrollmentRequest draft = admissionsService.getStudentDraft(draftId, tenantKey, actorUserId);
        return ResponseEntity.ok(draft);
    }
    
    @DeleteMapping("/enrollments/students/draft/{draftId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<Void> deleteStudentDraft(
            @PathVariable Long draftId,
            Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        Long actorUserId = getUserId(authentication);
        admissionsService.deleteStudentDraft(draftId, tenantKey, actorUserId);
        return ResponseEntity.ok().build();
    }
    
    // Faculty Enrollment
    @PostMapping("/enrollments/faculty/validate")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<ValidationResponse> validateFacultyEnrollment(
            @Valid @RequestBody FacultyEnrollmentRequest request,
            Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        ValidationResponse response = admissionsService.validateFacultyEnrollment(request, tenantKey);
        return ResponseEntity.ok(response);
    }
    
    @PostMapping("/enrollments/faculty/commit")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<EnrollmentResponse> enrollFaculty(
            @Valid @RequestBody FacultyEnrollmentRequest request,
            Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        Long actorUserId = getUserId(authentication);
        EnrollmentResponse response = admissionsService.enrollFaculty(request, tenantKey, actorUserId);
        return ResponseEntity.ok(response);
    }
    
    // HOD Proposals
    @PostMapping("/faculty/propose-hod")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<Void> proposeHod(
            @Valid @RequestBody HodProposalRequest request,
            Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        Long actorUserId = getUserId(authentication);
        admissionsService.proposeHod(request, tenantKey, actorUserId);
        return ResponseEntity.ok().build();
    }
    
    @PostMapping("/admin/hod/assign")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> assignHod(
            @RequestParam Long facultyUserId,
            @RequestParam Long departmentId,
            Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        Long actorUserId = getUserId(authentication);
        admissionsService.assignHod(facultyUserId, departmentId, tenantKey, actorUserId);
        return ResponseEntity.ok().build();
    }
    
    // Bulk Import
    @PostMapping("/enrollments/students/bulk/validate")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<BulkImportResponse> validateBulkStudentImport(
            @Valid @RequestBody BulkImportRequest request,
            Authentication authentication) {
        // TODO: Implement bulk validation
        return ResponseEntity.ok(BulkImportResponse.builder()
            .totalRows(0)
            .successfulRows(0)
            .failedRows(0)
            .results(new ArrayList<>())
            .message("Bulk validation not yet implemented")
            .build());
    }
    
    @PostMapping("/enrollments/students/bulk/commit")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<BulkImportResponse> commitBulkStudentImport(
            @Valid @RequestBody BulkImportRequest request,
            Authentication authentication) {
        // TODO: Implement bulk commit
        return ResponseEntity.ok(BulkImportResponse.builder()
            .totalRows(0)
            .successfulRows(0)
            .failedRows(0)
            .results(new ArrayList<>())
            .message("Bulk import not yet implemented")
            .build());
    }
    
    // Record Management Endpoints
    @GetMapping("/students/{studentId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<StudentRecordResponse> getStudentById(
            @PathVariable Long studentId,
            Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        StudentRecordResponse student = admissionsService.getStudentById(tenantKey, studentId);
        if (student == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(student);
    }
    
    @PutMapping("/students/{studentId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<StudentRecordResponse> updateStudent(
            @PathVariable Long studentId,
            @Valid @RequestBody StudentUpdateRequest request,
            Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        StudentRecordResponse updatedStudent = admissionsService.updateStudent(tenantKey, studentId, request);
        if (updatedStudent == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(updatedStudent);
    }
    
    @DeleteMapping("/students/{studentId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<Void> deleteStudent(
            @PathVariable Long studentId,
            Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        boolean deleted = admissionsService.deleteStudent(tenantKey, studentId);
        if (!deleted) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping("/faculty/{facultyId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<FacultyRecordResponse> getFacultyById(
            @PathVariable Long facultyId,
            Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        FacultyRecordResponse faculty = admissionsService.getFacultyById(tenantKey, facultyId);
        if (faculty == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(faculty);
    }
    
    @PutMapping("/faculty/{facultyId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<FacultyRecordResponse> updateFaculty(
            @PathVariable Long facultyId,
            @Valid @RequestBody FacultyUpdateRequest request,
            Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        FacultyRecordResponse updatedFaculty = admissionsService.updateFaculty(tenantKey, facultyId, request);
        if (updatedFaculty == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(updatedFaculty);
    }
    
    @DeleteMapping("/faculty/{facultyId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<Void> deleteFaculty(
            @PathVariable Long facultyId,
            Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        boolean deleted = admissionsService.deleteFaculty(tenantKey, facultyId);
        if (!deleted) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.noContent().build();
    }
    
    @PostMapping("/faculty/{facultyId}/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<FacultyRecordResponse> updateFacultyStatus(
            @PathVariable Long facultyId,
            @Valid @RequestBody FacultyStatusUpdateRequest request,
            Authentication authentication) {
        String tenantKey = getTenantKey(authentication);
        FacultyRecordResponse updatedFaculty = admissionsService.updateFacultyStatus(tenantKey, facultyId, request);
        if (updatedFaculty == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(updatedFaculty);
    }
    
    // Upload signing
    @PostMapping("/uploads/sign")
    @PreAuthorize("hasAnyRole('ADMIN', 'ADMISSIONS_OFFICER')")
    public ResponseEntity<UploadSignResponse> signUpload(
            @Valid @RequestBody UploadSignRequest request,
            Authentication authentication) {
        // TODO: Implement S3 presigned URL generation
        return ResponseEntity.ok(UploadSignResponse.builder()
            .uploadUrl("https://example.com/upload")
            .fileKey("temp-key")
            .presignedUrl("https://example.com/presigned")
            .expiresIn(3600L)
            .build());
    }
    
    // Helper methods
    private String getTenantKey(Authentication authentication) {
        // TODO: Extract tenant key from authentication context
        return "demo";
    }
    
    private Long getUserId(Authentication authentication) {
        // TODO: Extract user ID from authentication context
        return 1L;
    }
    
    private List<RecentActivityResponse> getRecentActivityForUser(String tenantKey, Long userId) {
        List<RecentActivityResponse> activities = new ArrayList<>();
        
        try {
            // Get real audit logs from database
            var page = auditLogRepository.findByTenantKeyOrderByCreatedAtDesc(tenantKey, 
                org.springframework.data.domain.PageRequest.of(0, 10));
            List<AuditLog> auditLogs = page.getContent();
            
            for (AuditLog log : auditLogs) {
                // Map audit log to activity response
                String entityName = "Unknown";
                String description = String.format("%s on %s", log.getAction(), log.getEntityType());
                String icon = getIconForAction(log.getAction());
                String color = getColorForAction(log.getAction());
                
                activities.add(RecentActivityResponse.builder()
                    .id(log.getId())
                    .action(log.getAction())
                    .entityType(log.getEntityType())
                    .entityName(entityName)
                    .description(description)
                    .timestamp(log.getCreatedAt())
                    .icon(icon)
                    .color(color)
                    .build());
            }
            
            // If no audit logs exist, return some sample activities
            if (activities.isEmpty()) {
                activities.add(RecentActivityResponse.builder()
                    .id(1L)
                    .action("SYSTEM_STARTED")
                    .entityType("system")
                    .entityName("Collexus System")
                    .description("System initialized and ready for admissions")
                    .timestamp(OffsetDateTime.now().minusMinutes(5))
                    .icon("🚀")
                    .color("blue")
                    .build());
            }
            
        } catch (Exception e) {
            log.error("Error fetching recent activity: ", e);
        }
        
        return activities;
    }
    
    private String getIconForAction(String action) {
        switch (action) {
            case "STUDENT_ENROLLED": return "🎓";
            case "DOCUMENT_UPLOADED": return "📄";
            case "RECORD_UPDATED": return "✏️";
            case "USER_LOGIN": return "🔐";
            case "SYSTEM_STARTED": return "🚀";
            default: return "📋";
        }
    }
    
    private String getColorForAction(String action) {
        switch (action) {
            case "STUDENT_ENROLLED": return "purple";
            case "DOCUMENT_UPLOADED": return "blue";
            case "RECORD_UPDATED": return "green";
            case "USER_LOGIN": return "orange";
            case "SYSTEM_STARTED": return "blue";
            default: return "gray";
        }
    }
}
