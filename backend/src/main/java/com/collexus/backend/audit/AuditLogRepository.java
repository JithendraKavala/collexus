package com.collexus.backend.audit;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {
    
    @Query("SELECT a FROM AuditLog a WHERE a.tenantKey = :tenantKey ORDER BY a.createdAt DESC")
    Page<AuditLog> findByTenantKeyOrderByCreatedAtDesc(@Param("tenantKey") String tenantKey, Pageable pageable);
    
    @Query("SELECT a FROM AuditLog a WHERE a.tenantKey = :tenantKey AND a.entityType = :entityType AND a.entityId = :entityId ORDER BY a.createdAt DESC")
    Page<AuditLog> findByTenantKeyAndEntityTypeAndEntityIdOrderByCreatedAtDesc(
        @Param("tenantKey") String tenantKey, 
        @Param("entityType") String entityType, 
        @Param("entityId") Long entityId, 
        Pageable pageable
    );
}

