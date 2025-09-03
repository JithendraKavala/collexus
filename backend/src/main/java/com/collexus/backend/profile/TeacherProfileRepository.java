package com.collexus.backend.profile;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface TeacherProfileRepository extends JpaRepository<TeacherProfile, Long> {
    
    Optional<TeacherProfile> findByUserId(Long userId);
    
    Optional<TeacherProfile> findByEmployeeCode(String employeeCode);
    
    Optional<TeacherProfile> findBySlug(String slug);
    
    @Query("SELECT COUNT(t) FROM TeacherProfile t WHERE t.employeeCode LIKE :prefix%")
    long countByEmployeeCodeStartingWith(@Param("prefix") String prefix);
}

