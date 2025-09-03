package com.collexus.backend.department;

import com.collexus.backend.user.User;
import com.collexus.backend.user.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.collexus.backend.department.dto.DepartmentListResponse;
import java.util.List;
import java.util.Optional;
import java.util.Map;
import java.util.HashMap;
import java.util.stream.Collectors;

@Service
public class DepartmentManagementService {
    
    private final DepartmentRepository departmentRepository;
    private final BranchRepository branchRepository;
    private final CourseRepository courseRepository;
    private final UserRepository userRepository;
    
    public DepartmentManagementService(
            DepartmentRepository departmentRepository,
            BranchRepository branchRepository,
            CourseRepository courseRepository,
            UserRepository userRepository) {
        this.departmentRepository = departmentRepository;
        this.branchRepository = branchRepository;
        this.courseRepository = courseRepository;
        this.userRepository = userRepository;
    }
    
    // Department Management
    public List<Department> getAllDepartments(String tenantKey) {
        return departmentRepository.findByTenantKeyOrderByName(tenantKey);
    }
    
    public List<Department> getAllDepartmentsWithBranches(String tenantKey) {
        List<Department> departments = departmentRepository.findByTenantKeyOrderByName(tenantKey);
        // The branches will be loaded lazily when accessed
        return departments;
    }
    
    public List<DepartmentListResponse> getAllDepartmentsAsDTOs(String tenantKey) {
        List<Department> departments = departmentRepository.findByTenantKeyOrderByName(tenantKey);
        
        return departments.stream().map(dept -> {
            // Get branch count
            int branchCount = branchRepository.countByTenantKeyAndDepartmentId(tenantKey, dept.getId());
            
            // Get course count (sum of all branches in this department)
            int courseCount = branchRepository.findByTenantKeyAndDepartmentIdOrderByName(tenantKey, dept.getId())
                .stream()
                .mapToInt(branch -> courseRepository.countByTenantKeyAndBranchId(tenantKey, branch.getId()))
                .sum();
            
            return new DepartmentListResponse(
                dept.getId(),
                dept.getTenantKey(),
                dept.getCode(),
                dept.getName(),
                dept.getHodUserId(),
                dept.getHodName(),
                branchCount,
                courseCount,
                dept.getCreatedAt(),
                dept.getUpdatedAt()
            );
        }).collect(Collectors.toList());
    }
    
    public Optional<Department> getDepartmentById(String tenantKey, Long id) {
        return departmentRepository.findByTenantKeyAndId(tenantKey, id);
    }
    
    public Optional<Department> getDepartmentByCode(String tenantKey, String code) {
        return departmentRepository.findByTenantKeyAndCode(tenantKey, code);
    }
    
    @Transactional
    public Department createDepartment(String tenantKey, String code, String name, Long hodUserId) {
        Department department = new Department();
        department.setTenantKey(tenantKey);
        department.setCode(code);
        department.setName(name);
        
        if (hodUserId != null) {
            User hodUser = userRepository.findById(hodUserId)
                .orElseThrow(() -> new RuntimeException("User not found"));
            department.setHodUser(hodUser);
        }
        
        return departmentRepository.save(department);
    }
    
    @Transactional
    public Department updateDepartment(String tenantKey, Long id, String code, String name, Long hodUserId) {
        Department department = departmentRepository.findByTenantKeyAndId(tenantKey, id)
                .orElseThrow(() -> new RuntimeException("Department not found"));
        
        department.setCode(code);
        department.setName(name);
        
        if (hodUserId != null) {
            User hodUser = userRepository.findById(hodUserId)
                .orElseThrow(() -> new RuntimeException("User not found"));
            department.setHodUser(hodUser);
        } else {
            department.setHodUser(null);
        }
        
        return departmentRepository.save(department);
    }
    
    @Transactional
    public void deleteDepartment(String tenantKey, Long id) {
        Department department = departmentRepository.findByTenantKeyAndId(tenantKey, id)
                .orElseThrow(() -> new RuntimeException("Department not found"));
        
        // Check if department has branches
        List<Branch> branches = branchRepository.findByTenantKeyAndDepartmentIdOrderByName(tenantKey, id);
        if (!branches.isEmpty()) {
            throw new RuntimeException("Cannot delete department with existing branches");
        }
        
        departmentRepository.delete(department);
    }
    
    // Branch Management
    public List<Branch> getAllBranches(String tenantKey) {
        return branchRepository.findByTenantKeyOrderByName(tenantKey);
    }
    
    public List<Branch> getBranchesByDepartment(String tenantKey, Long departmentId) {
        return branchRepository.findByTenantKeyAndDepartmentIdOrderByName(tenantKey, departmentId);
    }
    
    public List<Branch> getBranchesByType(String tenantKey, String type) {
        return branchRepository.findByTenantKeyAndTypeOrderByName(tenantKey, type);
    }
    
    public Optional<Branch> getBranchById(String tenantKey, Long id) {
        return branchRepository.findByTenantKeyAndId(tenantKey, id);
    }
    
    public Optional<Branch> getBranchByCode(String tenantKey, String code) {
        return branchRepository.findByTenantKeyAndCode(tenantKey, code);
    }
    
    @Transactional
    public Branch createBranch(String tenantKey, String code, String name, String type, 
                             Integer duration, Long departmentId, String description, Boolean isActive) {
        Department department = departmentRepository.findByTenantKeyAndId(tenantKey, departmentId)
                .orElseThrow(() -> new RuntimeException("Department not found"));
        
        Branch branch = new Branch();
        branch.setTenantKey(tenantKey);
        branch.setCode(code);
        branch.setName(name);
        branch.setType(type);
        branch.setDuration(duration);
        branch.setDepartment(department);
        branch.setDescription(description);
        branch.setIsActive(isActive != null ? isActive : true);
        
        Branch savedBranch = branchRepository.save(branch);
        
        // Add branch to department's branch list
        department.addBranch(savedBranch);
        departmentRepository.save(department);
        
        return savedBranch;
    }
    
    @Transactional
    public Branch updateBranch(String tenantKey, Long id, String code, String name, String type, 
                             Integer duration, Long departmentId, String description, Boolean isActive) {
        Branch branch = branchRepository.findByTenantKeyAndId(tenantKey, id)
                .orElseThrow(() -> new RuntimeException("Branch not found"));
        
        // If department is changing, update the association
        if (!branch.getDepartment().getId().equals(departmentId)) {
            Department oldDepartment = branch.getDepartment();
            Department newDepartment = departmentRepository.findByTenantKeyAndId(tenantKey, departmentId)
                    .orElseThrow(() -> new RuntimeException("Department not found"));
            
            // Remove from old department
            oldDepartment.removeBranch(branch);
            departmentRepository.save(oldDepartment);
            
            // Add to new department
            branch.setDepartment(newDepartment);
            newDepartment.addBranch(branch);
            departmentRepository.save(newDepartment);
        }
        
        branch.setCode(code);
        branch.setName(name);
        branch.setType(type);
        branch.setDuration(duration);
        branch.setDescription(description);
        branch.setIsActive(isActive);
        
        return branchRepository.save(branch);
    }
    
    @Transactional
    public void deleteBranch(String tenantKey, Long id) {
        Branch branch = branchRepository.findByTenantKeyAndId(tenantKey, id)
                .orElseThrow(() -> new RuntimeException("Branch not found"));
        
        // Remove from department
        Department department = branch.getDepartment();
        department.removeBranch(branch);
        departmentRepository.save(department);
        
        branchRepository.delete(branch);
    }
    
    // Course Management methods remain the same...
    public List<Course> getAllCourses(String tenantKey) {
        return courseRepository.findByTenantKeyOrderByName(tenantKey);
    }
    
    public Optional<Course> getCourseById(String tenantKey, Long id) {
        return courseRepository.findByTenantKeyAndId(tenantKey, id);
    }
    
    public List<Course> getCoursesByDepartment(String tenantKey, Long departmentId) {
        return courseRepository.findByTenantKeyAndDepartmentIdOrderByName(tenantKey, departmentId);
    }
    
    public List<Course> getCoursesByBranch(String tenantKey, Long branchId) {
        return courseRepository.findByTenantKeyAndBranchIdOrderBySemesterAscNameAsc(tenantKey, branchId);
    }
    
    public List<Course> getCoursesByBranchAndSemester(String tenantKey, Long branchId, Integer semester) {
        return courseRepository.findByTenantKeyAndBranchIdAndSemesterOrderByName(tenantKey, branchId, semester);
    }
    
    @Transactional
    public Course createCourse(String tenantKey, String code, String name, String title, Long branchId, 
                             Long departmentId, Integer credits, Integer semester, String description, 
                             String courseType, Boolean isActive) {
        Course course = new Course();
        course.setTenantKey(tenantKey);
        course.setCode(code);
        course.setName(name);
        course.setTitle(title);
        course.setBranchId(branchId);
        course.setDepartmentId(departmentId);
        course.setCredits(credits);
        course.setSemester(semester);
        course.setDescription(description);
        course.setCourseType(courseType);
        course.setIsActive(isActive != null ? isActive : true);
        
        return courseRepository.save(course);
    }
    
    @Transactional
    public Course updateCourse(String tenantKey, Long id, String code, String name, String title, Long branchId, 
                             Long departmentId, Integer credits, Integer semester, String description, 
                             String courseType, Boolean isActive) {
        Course course = courseRepository.findByTenantKeyAndId(tenantKey, id)
                .orElseThrow(() -> new RuntimeException("Course not found"));
        
        course.setCode(code);
        course.setName(name);
        course.setTitle(title);
        course.setBranchId(branchId);
        course.setDepartmentId(departmentId);
        course.setCredits(credits);
        course.setSemester(semester);
        course.setDescription(description);
        course.setCourseType(courseType);
        course.setIsActive(isActive);
        
        return courseRepository.save(course);
    }
    
    @Transactional
    public void deleteCourse(String tenantKey, Long id) {
        Course course = courseRepository.findByTenantKeyAndId(tenantKey, id)
                .orElseThrow(() -> new RuntimeException("Course not found"));
        
        courseRepository.delete(course);
    }
    
    // Statistics Endpoint
    public Map<String, Object> getDepartmentStats(String tenantKey) {
        List<Department> departments = getAllDepartmentsWithBranches(tenantKey);
        List<Branch> branches = getAllBranches(tenantKey);
        List<Course> courses = getAllCourses(tenantKey);
        
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalDepartments", departments.size());
        stats.put("totalBranches", branches.size());
        stats.put("totalCourses", courses.size());
        
        // Count branches by type
        Map<String, Long> branchesByType = new HashMap<>();
        for (Branch branch : branches) {
            String type = branch.getType();
            branchesByType.put(type, branchesByType.getOrDefault(type, 0L) + 1);
        }
        stats.put("branchesByType", branchesByType);
        
        // Count active vs inactive
        long activeBranches = 0;
        long activeCourses = 0;
        
        for (Branch branch : branches) {
            if (branch.getIsActive()) {
                activeBranches++;
            }
        }
        
        for (Course course : courses) {
            if (course.getIsActive()) {
                activeCourses++;
            }
        }
        
        stats.put("activeBranches", activeBranches);
        stats.put("activeCourses", activeCourses);
        
        return stats;
    }
}
