package com.collexus.backend.profile;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface StudentProfileRepository extends JpaRepository<StudentProfile, Long> {
    
    Optional<StudentProfile> findByUserId(Long userId);
    
    Optional<StudentProfile> findByRollNumber(String rollNumber);
    
    Optional<StudentProfile> findBySlug(String slug);
    
    @Query("SELECT COUNT(s) FROM StudentProfile s WHERE s.rollNumber LIKE :prefix%")
    long countByRollNumberStartingWith(@Param("prefix") String prefix);
    
    @Query("SELECT COUNT(s) FROM StudentProfile s WHERE s.admissionNumber LIKE :prefix%")
    long countByAdmissionNumberStartingWith(@Param("prefix") String prefix);
}

