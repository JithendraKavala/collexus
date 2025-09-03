package com.collexus.backend.admissions;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface HodProposalRepository extends JpaRepository<HodProposal, Long> {
    
    @Query("SELECT h FROM HodProposal h WHERE h.tenantKey = :tenantKey ORDER BY h.proposedAt DESC")
    Page<HodProposal> findByTenantKeyOrderByProposedAtDesc(@Param("tenantKey") String tenantKey, Pageable pageable);
    
    @Query("SELECT h FROM HodProposal h WHERE h.tenantKey = :tenantKey AND h.status = :status ORDER BY h.proposedAt DESC")
    Page<HodProposal> findByTenantKeyAndStatusOrderByProposedAtDesc(
        @Param("tenantKey") String tenantKey, 
        @Param("status") HodProposal.ProposalStatus status, 
        Pageable pageable
    );
    
    @Query("SELECT h FROM HodProposal h WHERE h.tenantKey = :tenantKey AND h.facultyUserId = :facultyUserId")
    List<HodProposal> findByTenantKeyAndFacultyUserId(@Param("tenantKey") String tenantKey, @Param("facultyUserId") Long facultyUserId);
    
    @Query("SELECT h FROM HodProposal h WHERE h.tenantKey = :tenantKey AND h.departmentId = :departmentId AND h.status = 'PROPOSED'")
    Optional<HodProposal> findActiveProposalByDepartment(@Param("tenantKey") String tenantKey, @Param("departmentId") Long departmentId);
}

