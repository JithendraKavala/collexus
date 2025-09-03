package com.collexus.backend.department;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DepartmentRepository extends JpaRepository<Department, Long> {
    
    List<Department> findByTenantKeyOrderByName(String tenantKey);
    
    Optional<Department> findByTenantKeyAndCode(String tenantKey, String code);
    
    Optional<Department> findByTenantKeyAndId(String tenantKey, Long id);
    
    @Query("SELECT d FROM Department d WHERE d.tenantKey = :tenantKey AND d.hodUser.id = :hodUserId")
    Optional<Department> findByTenantKeyAndHodUserId(@Param("tenantKey") String tenantKey, @Param("hodUserId") Long hodUserId);
}

