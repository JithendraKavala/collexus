package com.collexus.backend.projects.repository;

import com.collexus.backend.projects.entity.ProjectLike;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;


@Repository
public interface ProjectLikeRepository extends JpaRepository<ProjectLike, UUID> {
    
    // Check if user liked a project
    boolean existsByProjectIdAndUserId(UUID projectId, Long userId);
    
    // Find like by project and user
    Optional<ProjectLike> findByProjectIdAndUserId(UUID projectId, Long userId);
    
    // Count likes for a project
    long countByProjectId(UUID projectId);
    
    // Find projects liked by user
    @Query("SELECT pl.projectId FROM ProjectLike pl WHERE pl.userId = :userId")
    List<UUID> findProjectIdsByUserId(@Param("userId") Long userId);
    
    // Find users who liked a project
    @Query("SELECT pl.userId FROM ProjectLike pl WHERE pl.projectId = :projectId")
    List<UUID> findUserIdsByProjectId(@Param("projectId") UUID projectId);
    
    // Delete like
    void deleteByProjectIdAndUserId(UUID projectId, Long userId);
}
