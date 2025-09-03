package com.collexus.backend.department;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {
    
    List<Course> findByTenantKeyOrderByName(String tenantKey);
    
    List<Course> findByTenantKeyAndDepartmentIdOrderByName(String tenantKey, Long departmentId);
    
    List<Course> findByTenantKeyAndBranchIdOrderBySemesterAscNameAsc(String tenantKey, Long branchId);
    
    List<Course> findByTenantKeyAndBranchIdAndSemesterOrderByName(String tenantKey, Long branchId, Integer semester);
    
    List<Course> findByTenantKeyAndIsActiveOrderByName(String tenantKey, Boolean isActive);
    
    Optional<Course> findByTenantKeyAndCode(String tenantKey, String code);
    
    Optional<Course> findByTenantKeyAndId(String tenantKey, Long id);
    
    @Query("SELECT c FROM Course c WHERE c.tenantKey = :tenantKey AND c.courseType = :courseType ORDER BY c.name")
    List<Course> findByTenantKeyAndCourseTypeOrderByName(@Param("tenantKey") String tenantKey, @Param("courseType") String courseType);
    
    @Query("SELECT COUNT(c) FROM Course c WHERE c.tenantKey = :tenantKey AND c.branchId = :branchId")
    int countByTenantKeyAndBranchId(@Param("tenantKey") String tenantKey, @Param("branchId") Long branchId);
}






