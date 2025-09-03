package com.collexus.backend.projects.repository;

import com.collexus.backend.projects.entity.Project;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;


@Repository
public interface ProjectRepository extends JpaRepository<Project, UUID> {
    
    // Find by slug and tenant
    Optional<Project> findBySlugAndTenantKey(String slug, String tenantKey);
    
    // Find by owner
    List<Project> findByOwnerUserIdOrderByUpdatedAtDesc(UUID ownerUserId);
    
    // Find public projects with pagination
    Page<Project> findByVisibilityAndStatusOrderByUpdatedAtDesc(
        Project.Visibility visibility, 
        Project.Status status, 
        Pageable pageable
    );
    
    // Find featured projects
    List<Project> findByFeaturedTrueAndVisibilityAndStatusOrderByUpdatedAtDesc(
        Project.Visibility visibility, 
        Project.Status status
    );
    
    // Find pinned projects for a user
    List<Project> findByPinnedOnProfileTrueAndOwnerUserIdOrderByUpdatedAtDesc(UUID ownerUserId);
    
    // Search projects by title or description
    @Query("SELECT p FROM Project p WHERE " +
           "p.visibility = :visibility AND p.status = :status AND " +
           "(:search IS NULL OR " +
           "LOWER(p.title) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(p.shortDesc) LIKE LOWER(CONCAT('%', :search, '%')))")
    Page<Project> searchProjects(
        @Param("search") String search,
        @Param("visibility") Project.Visibility visibility,
        @Param("status") Project.Status status,
        Pageable pageable
    );
    
    // Find projects by tags
    @Query("SELECT p FROM Project p WHERE " +
           "p.visibility = :visibility AND p.status = :status AND " +
           ":tag = ANY(p.tags)")
    Page<Project> findByTagsContaining(
        @Param("tag") String tag,
        @Param("visibility") Project.Visibility visibility,
        @Param("status") Project.Status status,
        Pageable pageable
    );
    
    // Find projects by multiple tags
    @Query("SELECT p FROM Project p WHERE " +
           "p.visibility = :visibility AND p.status = :status AND " +
           "p.tags && :tags")
    Page<Project> findByTagsOverlap(
        @Param("tags") List<String> tags,
        @Param("visibility") Project.Visibility visibility,
        @Param("status") Project.Status status,
        Pageable pageable
    );
    
    // Check if slug exists for tenant
    boolean existsBySlugAndTenantKey(String slug, String tenantKey);
    
    // Find projects by source type
    List<Project> findBySourceTypeAndOwnerUserIdOrderByUpdatedAtDesc(
        Project.SourceType sourceType, 
        UUID ownerUserId
    );
    
    // Find projects by status
    List<Project> findByStatusAndOwnerUserIdOrderByUpdatedAtDesc(
        Project.Status status, 
        UUID ownerUserId
    );
}
