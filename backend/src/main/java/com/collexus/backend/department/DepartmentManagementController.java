package com.collexus.backend.department;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.collexus.backend.department.dto.DepartmentUpdateRequest;
import com.collexus.backend.department.dto.DepartmentListResponse;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/departments")
@CrossOrigin(origins = {"http://localhost:3000"})
public class DepartmentManagementController {
    
    private final DepartmentManagementService departmentManagementService;
    
    @Value("${collexus.tenant.key:demo}")
    private String defaultTenant;
    
    public DepartmentManagementController(DepartmentManagementService departmentManagementService) {
        this.departmentManagementService = departmentManagementService;
    }
    
    // Department Management Endpoints
    
    @GetMapping
    public ResponseEntity<List<DepartmentListResponse>> getAllDepartments() {
        List<DepartmentListResponse> departments = departmentManagementService.getAllDepartmentsAsDTOs(defaultTenant);
        return ResponseEntity.ok(departments);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Department> getDepartmentById(@PathVariable Long id) {
        return departmentManagementService.getDepartmentById(defaultTenant, id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public ResponseEntity<Department> createDepartment(@RequestBody Map<String, Object> request) {
        String code = (String) request.get("code");
        String name = (String) request.get("name");
        Long hodUserId = request.get("hodUserId") != null ? Long.valueOf(request.get("hodUserId").toString()) : null;
        
        Department department = departmentManagementService.createDepartment(defaultTenant, code, name, hodUserId);
        return ResponseEntity.ok(department);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Department> updateDepartment(
            @PathVariable Long id, 
            @RequestBody DepartmentUpdateRequest request) {
        Department department = departmentManagementService.updateDepartment(defaultTenant, id, request.getCode(), request.getName(), request.getHodUserId());
        
        // Return a clean department object to avoid JSON serialization issues
        Department cleanDepartment = new Department();
        cleanDepartment.setId(department.getId());
        cleanDepartment.setTenantKey(department.getTenantKey());
        cleanDepartment.setCode(department.getCode());
        cleanDepartment.setName(department.getName());
        cleanDepartment.setHodUser(department.getHodUser());
        cleanDepartment.setCreatedAt(department.getCreatedAt());
        cleanDepartment.setUpdatedAt(department.getUpdatedAt());
        
        return ResponseEntity.ok(cleanDepartment);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDepartment(@PathVariable Long id) {
        departmentManagementService.deleteDepartment(defaultTenant, id);
        return ResponseEntity.noContent().build();
    }
    
    // Branch Management Endpoints
    
    @GetMapping("/branches")
    public ResponseEntity<List<Branch>> getAllBranches() {
        List<Branch> branches = departmentManagementService.getAllBranches(defaultTenant);
        return ResponseEntity.ok(branches);
    }
    
    @GetMapping("/branches/{id}")
    public ResponseEntity<Branch> getBranchById(@PathVariable Long id) {
        return departmentManagementService.getBranchById(defaultTenant, id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/branches/department/{departmentId}")
    public ResponseEntity<List<Branch>> getBranchesByDepartment(@PathVariable Long departmentId) {
        List<Branch> branches = departmentManagementService.getBranchesByDepartment(defaultTenant, departmentId);
        return ResponseEntity.ok(branches);
    }
    
    @GetMapping("/branches/type/{type}")
    public ResponseEntity<List<Branch>> getBranchesByType(@PathVariable String type) {
        List<Branch> branches = departmentManagementService.getBranchesByType(defaultTenant, type);
        return ResponseEntity.ok(branches);
    }
    
    @PostMapping("/branches")
    public ResponseEntity<Branch> createBranch(@RequestBody Map<String, Object> request) {
        String code = (String) request.get("code");
        String name = (String) request.get("name");
        String type = (String) request.get("type");
        Integer duration = Integer.valueOf(request.get("duration").toString());
        Long departmentId = Long.valueOf(request.get("departmentId").toString());
        String description = (String) request.get("description");
        Boolean isActive = request.get("isActive") != null ? Boolean.valueOf(request.get("isActive").toString()) : true;
        
        Branch branch = departmentManagementService.createBranch(
            defaultTenant, code, name, type, duration, departmentId, description, isActive
        );
        return ResponseEntity.ok(branch);
    }
    
    @PutMapping("/branches/{id}")
    public ResponseEntity<Branch> updateBranch(
            @PathVariable Long id, 
            @RequestBody Map<String, Object> request) {
        String code = (String) request.get("code");
        String name = (String) request.get("name");
        String type = (String) request.get("type");
        Integer duration = Integer.valueOf(request.get("duration").toString());
        Long departmentId = Long.valueOf(request.get("departmentId").toString());
        String description = (String) request.get("description");
        Boolean isActive = Boolean.valueOf(request.get("isActive").toString());
        
        Branch branch = departmentManagementService.updateBranch(
            defaultTenant, id, code, name, type, duration, departmentId, description, isActive
        );
        return ResponseEntity.ok(branch);
    }
    
    @DeleteMapping("/branches/{id}")
    public ResponseEntity<Void> deleteBranch(@PathVariable Long id) {
        departmentManagementService.deleteBranch(defaultTenant, id);
        return ResponseEntity.noContent().build();
    }
    
    // Course Management Endpoints
    
    @GetMapping("/courses")
    public ResponseEntity<List<Course>> getAllCourses() {
        List<Course> courses = departmentManagementService.getAllCourses(defaultTenant);
        return ResponseEntity.ok(courses);
    }
    
    @GetMapping("/courses/{id}")
    public ResponseEntity<Course> getCourseById(@PathVariable Long id) {
        return departmentManagementService.getCourseById(defaultTenant, id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/courses/department/{departmentId}")
    public ResponseEntity<List<Course>> getCoursesByDepartment(@PathVariable Long departmentId) {
        List<Course> courses = departmentManagementService.getCoursesByDepartment(defaultTenant, departmentId);
        return ResponseEntity.ok(courses);
    }
    
    @GetMapping("/courses/branch/{branchId}")
    public ResponseEntity<List<Course>> getCoursesByBranch(@PathVariable Long branchId) {
        List<Course> courses = departmentManagementService.getCoursesByBranch(defaultTenant, branchId);
        return ResponseEntity.ok(courses);
    }
    
    @GetMapping("/courses/branch/{branchId}/semester/{semester}")
    public ResponseEntity<List<Course>> getCoursesByBranchAndSemester(
            @PathVariable Long branchId, 
            @PathVariable Integer semester) {
        List<Course> courses = departmentManagementService.getCoursesByBranchAndSemester(defaultTenant, branchId, semester);
        return ResponseEntity.ok(courses);
    }
    
    @PostMapping("/courses")
    public ResponseEntity<Course> createCourse(@RequestBody Map<String, Object> request) {
        String code = (String) request.get("code");
        String name = (String) request.get("name");
        String title = (String) request.get("title");
        Long branchId = Long.valueOf(request.get("branchId").toString());
        Long departmentId = Long.valueOf(request.get("departmentId").toString());
        Integer credits = Integer.valueOf(request.get("credits").toString());
        Integer semester = Integer.valueOf(request.get("semester").toString());
        String description = (String) request.get("description");
        String courseType = (String) request.get("courseType");
        Boolean isActive = request.get("isActive") != null ? Boolean.valueOf(request.get("isActive").toString()) : true;
        
        Course course = departmentManagementService.createCourse(
            defaultTenant, code, name, title, branchId, departmentId, credits, semester, description, courseType, isActive
        );
        return ResponseEntity.ok(course);
    }
    
    @PutMapping("/courses/{id}")
    public ResponseEntity<Course> updateCourse(
            @PathVariable Long id, 
            @RequestBody Map<String, Object> request) {
        String code = (String) request.get("code");
        String name = (String) request.get("name");
        String title = (String) request.get("title");
        Long branchId = Long.valueOf(request.get("branchId").toString());
        Long departmentId = Long.valueOf(request.get("departmentId").toString());
        Integer credits = Integer.valueOf(request.get("credits").toString());
        Integer semester = Integer.valueOf(request.get("semester").toString());
        String description = (String) request.get("description");
        String courseType = (String) request.get("courseType");
        Boolean isActive = Boolean.valueOf(request.get("isActive").toString());
        
        Course course = departmentManagementService.updateCourse(
            defaultTenant, id, code, name, title, branchId, departmentId, credits, semester, description, courseType, isActive
        );
        return ResponseEntity.ok(course);
    }
    
    @DeleteMapping("/courses/{id}")
    public ResponseEntity<Void> deleteCourse(@PathVariable Long id) {
        departmentManagementService.deleteCourse(defaultTenant, id);
        return ResponseEntity.noContent().build();
    }
    
    // Statistics Endpoint
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getDepartmentStats() {
        Map<String, Object> stats = departmentManagementService.getDepartmentStats(defaultTenant);
        return ResponseEntity.ok(stats);
    }
}
