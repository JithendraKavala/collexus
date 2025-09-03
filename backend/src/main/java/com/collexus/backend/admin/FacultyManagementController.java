package com.collexus.backend.admin;

import com.collexus.backend.user.User;
import com.collexus.backend.user.UserRepository;
import com.collexus.backend.user.Role;
import com.collexus.backend.department.Department;
import com.collexus.backend.department.DepartmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.stream.Collectors;
import java.time.LocalDate;
import java.util.Set;
import com.collexus.backend.user.User.UserStatus;

@RestController
@RequestMapping("/api/admin/faculty")
@PreAuthorize("hasRole('ADMIN')")
public class FacultyManagementController {

    private final UserRepository userRepository;
    private final DepartmentRepository departmentRepository;

    public FacultyManagementController(UserRepository userRepository, DepartmentRepository departmentRepository) {
        this.userRepository = userRepository;
        this.departmentRepository = departmentRepository;
    }

    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getAllFaculty() {
        try {
            List<User> faculty = userRepository.findByTenantKeyAndRole("demo", Role.TEACHER);
            
            List<Map<String, Object>> facultyData = faculty.stream()
                .map(user -> {
                    Map<String, Object> facultyMap = new HashMap<>();
                    Department dept = null;
                    if (user.getDepartmentId() != null) {
                        dept = departmentRepository.findById(user.getDepartmentId()).orElse(null);
                    }
                    
                    facultyMap.put("id", user.getId());
                    facultyMap.put("name", user.getName());
                    facultyMap.put("email", user.getEmail());
                    facultyMap.put("phone", user.getPhone());
                    facultyMap.put("employeeCode", user.getEmployeeCode() != null ? user.getEmployeeCode() : "");
                    facultyMap.put("designation", user.getDesignation() != null ? user.getDesignation() : "");
                    facultyMap.put("departmentId", user.getDepartmentId());
                    facultyMap.put("departmentName", dept != null ? dept.getName() : "");
                    facultyMap.put("experienceYears", user.getExperienceYears() != null ? user.getExperienceYears() : 0);
                    facultyMap.put("dateOfJoining", user.getDateOfJoining() != null ? user.getDateOfJoining().toString() : "");
                    facultyMap.put("presentStatus", user.getPresentStatus() != null ? user.getPresentStatus() : "");
                    facultyMap.put("numberOfPromotions", user.getNumberOfPromotions() != null ? user.getNumberOfPromotions() : 0);
                    facultyMap.put("academicExperienceYears", user.getAcademicExperienceYears() != null ? user.getAcademicExperienceYears() : 0);
                    facultyMap.put("industryExperienceYears", user.getIndustryExperienceYears() != null ? user.getIndustryExperienceYears() : 0);
                    facultyMap.put("totalExperienceYears", user.getTotalExperienceYears() != null ? user.getTotalExperienceYears() : 0);
                    facultyMap.put("internationalJournalsCount", user.getInternationalJournalsCount() != null ? user.getInternationalJournalsCount() : 0);
                    facultyMap.put("conferencePapersCount", user.getConferencePapersCount() != null ? user.getConferencePapersCount() : 0);
                    facultyMap.put("nationalJournalsCount", user.getNationalJournalsCount() != null ? user.getNationalJournalsCount() : 0);
                    facultyMap.put("booksBookChaptersCount", user.getBooksBookChaptersCount() != null ? user.getBooksBookChaptersCount() : 0);
                    facultyMap.put("conferenceReviewerCount", user.getConferenceReviewerCount() != null ? user.getConferenceReviewerCount() : 0);
                    facultyMap.put("nptelCertificationsCount", user.getNptelCertificationsCount() != null ? user.getNptelCertificationsCount() : 0);
                    facultyMap.put("patentsGrantedCount", user.getPatentsGrantedCount() != null ? user.getPatentsGrantedCount() : 0);
                    facultyMap.put("patentsPublishedCount", user.getPatentsPublishedCount() != null ? user.getPatentsPublishedCount() : 0);
                    facultyMap.put("workshopsConductedCount", user.getWorkshopsConductedCount() != null ? user.getWorkshopsConductedCount() : 0);
                    facultyMap.put("workshopsAttendedCount", user.getWorkshopsAttendedCount() != null ? user.getWorkshopsAttendedCount() : 0);
                    facultyMap.put("phdSupervisedCount", user.getPhdSupervisedCount() != null ? user.getPhdSupervisedCount() : 0);
                    facultyMap.put("phdSupervisingCount", user.getPhdSupervisingCount() != null ? user.getPhdSupervisingCount() : 0);
                    facultyMap.put("professionalMembershipsCount", user.getProfessionalMembershipsCount() != null ? user.getProfessionalMembershipsCount() : 0);
                    facultyMap.put("photoUrl", user.getPhotoUrl() != null ? user.getPhotoUrl() : "");
                    facultyMap.put("signatureUrl", user.getSignatureUrl() != null ? user.getSignatureUrl() : "");
                    facultyMap.put("addressLine1", user.getAddressLine1() != null ? user.getAddressLine1() : "");
                    facultyMap.put("addressLine2", user.getAddressLine2() != null ? user.getAddressLine2() : "");
                    facultyMap.put("city", user.getCity() != null ? user.getCity() : "");
                    facultyMap.put("state", user.getState() != null ? user.getState() : "");
                    facultyMap.put("pincode", user.getPincode() != null ? user.getPincode() : "");
                    facultyMap.put("orcidId", user.getOrcidId() != null ? user.getOrcidId() : "");
                    facultyMap.put("googleScholarId", user.getGoogleScholarId() != null ? user.getGoogleScholarId() : "");
                    facultyMap.put("linkedinUrl", user.getLinkedinUrl() != null ? user.getLinkedinUrl() : "");
                    facultyMap.put("researchInterests", user.getResearchInterests() != null ? user.getResearchInterests() : "");
                    facultyMap.put("specializations", user.getSpecializations() != null ? user.getSpecializations() : "");
                    facultyMap.put("isHodProposed", user.getIsHodProposed() != null ? user.getIsHodProposed() : false);
                    facultyMap.put("active", user.getActive());
                    
                    return facultyMap;
                })
                .collect(Collectors.toList());
            
            return ResponseEntity.ok(facultyData);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/departments/{departmentId}")
    public ResponseEntity<List<Map<String, Object>>> getFacultyByDepartment(@PathVariable Long departmentId) {
        try {
            List<User> faculty = userRepository.findByTenantKeyAndRole("demo", Role.TEACHER);
            
            List<Map<String, Object>> facultyData = faculty.stream()
                .filter(user -> user.getDepartmentId() != null && user.getDepartmentId().equals(departmentId))
                .map(user -> {
                    Map<String, Object> facultyMap = new HashMap<>();
                    facultyMap.put("id", user.getId());
                    facultyMap.put("name", user.getName());
                    facultyMap.put("email", user.getEmail());
                    facultyMap.put("designation", user.getDesignation() != null ? user.getDesignation() : "");
                    facultyMap.put("experienceYears", user.getExperienceYears() != null ? user.getExperienceYears() : 0);
                    facultyMap.put("isHodProposed", user.getIsHodProposed() != null ? user.getIsHodProposed() : false);
                    facultyMap.put("active", user.getActive());
                    return facultyMap;
                })
                .collect(Collectors.toList());
            
            return ResponseEntity.ok(facultyData);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @PostMapping("/{facultyId}/propose-hod")
    public ResponseEntity<Map<String, Object>> proposeHOD(@PathVariable Long facultyId, @RequestParam Long departmentId) {
        try {
            User faculty = userRepository.findById(facultyId).orElse(null);
            if (faculty == null) {
                return ResponseEntity.notFound().build();
            }
            
            // Check if faculty belongs to the department
            if (!faculty.getDepartmentId().equals(departmentId)) {
                return ResponseEntity.badRequest().body(Map.of(
                    "error", "Faculty must belong to the department to be proposed as HOD"
                ));
            }
            
            // Check if faculty has TEACHER role
            if (!faculty.getRoles().contains(Role.TEACHER)) {
                return ResponseEntity.badRequest().body(Map.of(
                    "error", "Only faculty members can be proposed as HOD"
                ));
            }
            
            // Set HOD proposal
            faculty.setIsHodProposed(true);
            userRepository.save(faculty);
            
            return ResponseEntity.ok(Map.of(
                "message", "Faculty proposed as HOD successfully",
                "facultyId", facultyId,
                "departmentId", departmentId
            ));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", "Failed to propose HOD"));
        }
    }

    @PostMapping("/{facultyId}/remove-hod-proposal")
    public ResponseEntity<Map<String, Object>> removeHODProposal(@PathVariable Long facultyId) {
        try {
            User faculty = userRepository.findById(facultyId).orElse(null);
            if (faculty == null) {
                return ResponseEntity.notFound().build();
            }
            
            faculty.setIsHodProposed(false);
            userRepository.save(faculty);
            
            return ResponseEntity.ok(Map.of(
                "message", "HOD proposal removed successfully",
                "facultyId", facultyId
            ));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", "Failed to remove HOD proposal"));
        }
    }
}
