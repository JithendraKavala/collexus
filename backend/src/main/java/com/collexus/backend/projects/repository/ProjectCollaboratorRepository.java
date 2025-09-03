package com.collexus.backend.projects.repository;

import com.collexus.backend.projects.entity.ProjectCollaborator;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;


@Repository
public interface ProjectCollaboratorRepository extends JpaRepository<ProjectCollaborator, UUID> {
    
    // Find collaborators for a project
    List<ProjectCollaborator> findByProjectIdOrderByCreatedAtAsc(UUID projectId);
    
    // Find projects where user is a collaborator
    @Query("SELECT pc.projectId FROM ProjectCollaborator pc WHERE pc.userId = :userId")
    List<UUID> findProjectIdsByUserId(@Param("userId") Long userId);
    
    // Find specific collaboration
    Optional<ProjectCollaborator> findByProjectIdAndUserId(UUID projectId, Long userId);
    
    // Check if user is collaborator
    boolean existsByProjectIdAndUserId(UUID projectId, Long userId);
    
    // Find collaborators by role
    List<ProjectCollaborator> findByProjectIdAndRoleOrderByCreatedAtAsc(
        UUID projectId, 
        ProjectCollaborator.Role role
    );
    
    // Find all collaborations for a user
    List<ProjectCollaborator> findByUserIdOrderByCreatedAtDesc(Long userId);
    
    // Delete collaboration
    void deleteByProjectIdAndUserId(UUID projectId, Long userId);
    
    // Count collaborators for a project
    long countByProjectId(UUID projectId);
}
