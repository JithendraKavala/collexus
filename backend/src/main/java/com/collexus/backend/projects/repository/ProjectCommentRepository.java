package com.collexus.backend.projects.repository;

import com.collexus.backend.projects.entity.ProjectComment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;


@Repository
public interface ProjectCommentRepository extends JpaRepository<ProjectComment, UUID> {
    
    // Find comments for a project (excluding soft deleted)
    Page<ProjectComment> findByProjectIdAndSoftDeleteFalseOrderByCreatedAtDesc(
        UUID projectId, 
        Pageable pageable
    );
    
    // Find top-level comments (no parent)
    Page<ProjectComment> findByProjectIdAndParentIdIsNullAndSoftDeleteFalseOrderByCreatedAtDesc(
        UUID projectId, 
        Pageable pageable
    );
    
    // Find replies to a comment
    List<ProjectComment> findByParentIdAndSoftDeleteFalseOrderByCreatedAtAsc(UUID parentId);
    
    // Count comments for a project
    long countByProjectIdAndSoftDeleteFalse(UUID projectId);
    
    // Find comments by user
    List<ProjectComment> findByUserIdAndSoftDeleteFalseOrderByCreatedAtDesc(Long userId);
    
    // Check if comment belongs to user
    boolean existsByIdAndUserId(UUID commentId, Long userId);
}
