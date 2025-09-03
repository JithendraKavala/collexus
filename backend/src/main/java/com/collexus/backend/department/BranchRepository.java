package com.collexus.backend.department;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BranchRepository extends JpaRepository<Branch, Long> {
    
    List<Branch> findByTenantKeyOrderByName(String tenantKey);
    
    @Query("SELECT b FROM Branch b WHERE b.tenantKey = :tenantKey AND b.department.id = :departmentId ORDER BY b.name")
    List<Branch> findByTenantKeyAndDepartmentIdOrderByName(@Param("tenantKey") String tenantKey, @Param("departmentId") Long departmentId);
    
    List<Branch> findByTenantKeyAndIsActiveOrderByName(String tenantKey, Boolean isActive);
    
    Optional<Branch> findByTenantKeyAndCode(String tenantKey, String code);
    
    Optional<Branch> findByTenantKeyAndId(String tenantKey, Long id);
    
    @Query("SELECT b FROM Branch b WHERE b.tenantKey = :tenantKey AND b.type = :type ORDER BY b.name")
    List<Branch> findByTenantKeyAndTypeOrderByName(@Param("tenantKey") String tenantKey, @Param("type") String type);
    
    @Query("SELECT COUNT(b) FROM Branch b WHERE b.tenantKey = :tenantKey AND b.department.id = :departmentId")
    int countByTenantKeyAndDepartmentId(@Param("tenantKey") String tenantKey, @Param("departmentId") Long departmentId);
}






