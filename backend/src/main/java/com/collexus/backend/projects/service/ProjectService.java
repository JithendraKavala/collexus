package com.collexus.backend.projects.service;

import com.collexus.backend.projects.dto.*;
import com.collexus.backend.projects.entity.*;
import com.collexus.backend.projects.repository.*;
import com.collexus.backend.user.User;
import com.collexus.backend.user.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class ProjectService {
    
    private final ProjectRepository projectRepository;
    private final ProjectCollaboratorRepository collaboratorRepository;
    private final ProjectCommentRepository commentRepository;
    private final ProjectLikeRepository likeRepository;
    private final UserRepository userRepository;
    private final GithubRepoSnapshotRepository repoSnapshotRepository;
    
    // Project CRUD operations
    public ProjectDto createProject(CreateProjectRequest request, Long userId) {
        log.info("Creating project for user: {}", userId);
        
        // Generate slug
        String slug = generateSlug(request.getTitle());
        
        Project project = new Project();
        project.setTenantKey("default");
        project.setOwnerUserId(userId);
        project.setSlug(slug);
        project.setSourceType(request.getSourceType());
        project.setTitle(request.getTitle());
        project.setShortDesc(request.getShortDesc());
        project.setDescMarkdown(request.getDescMarkdown());
        project.setCoverUrl(request.getCoverUrl());
        project.setGalleryJson(request.getGalleryJson());
        project.setRepoFullName(request.getRepoFullName());
        project.setLiveUrl(request.getLiveUrl());
        project.setTags(request.getTags());
        project.setVisibility(request.getVisibility());
        project.setPinnedOnProfile(request.getPinnedOnProfile());
        project.setStatus(Project.Status.DRAFT);
        
        // If GitHub project, fetch repo info
        if (request.getSourceType() == Project.SourceType.GITHUB && request.getRepoFullName() != null) {
            fetchAndSetGithubInfo(project, request.getRepoFullName(), userId);
        }
        
        project = projectRepository.save(project);
        
        // Add owner as collaborator
        addOwnerAsCollaborator(project.getId(), userId);
        
        return convertToDto(project, userId);
    }
    
    public ProjectDto updateProject(UUID projectId, UpdateProjectRequest request, Long userId) {
        log.info("Updating project: {} by user: {}", projectId, userId);
        
        Project project = projectRepository.findById(projectId)
            .orElseThrow(() -> new RuntimeException("Project not found"));
        
        // Check permissions
        if (!canEditProject(project, userId)) {
            throw new RuntimeException("Insufficient permissions");
        }
        
        // Update fields
        if (request.getTitle() != null) {
            project.setTitle(request.getTitle());
            // Regenerate slug if title changed
            project.setSlug(generateSlug(request.getTitle()));
        }
        if (request.getShortDesc() != null) {
            project.setShortDesc(request.getShortDesc());
        }
        if (request.getDescMarkdown() != null) {
            project.setDescMarkdown(request.getDescMarkdown());
        }
        if (request.getCoverUrl() != null) {
            project.setCoverUrl(request.getCoverUrl());
        }
        if (request.getGalleryJson() != null) {
            project.setGalleryJson(request.getGalleryJson());
        }
        if (request.getLiveUrl() != null) {
            project.setLiveUrl(request.getLiveUrl());
        }
        if (request.getTags() != null) {
            project.setTags(request.getTags());
        }
        if (request.getVisibility() != null) {
            project.setVisibility(request.getVisibility());
        }
        if (request.getPinnedOnProfile() != null) {
            project.setPinnedOnProfile(request.getPinnedOnProfile());
        }
        if (request.getStatus() != null) {
            project.setStatus(request.getStatus());
        }
        
        project = projectRepository.save(project);
        return convertToDto(project, userId);
    }
    
    public void deleteProject(UUID projectId, Long userId) {
        log.info("Deleting project: {} by user: {}", projectId, userId);
        
        Project project = projectRepository.findById(projectId)
            .orElseThrow(() -> new RuntimeException("Project not found"));
        
        // Check permissions
        if (!canEditProject(project, userId)) {
            throw new RuntimeException("Insufficient permissions");
        }
        
        // Soft delete by archiving
        project.setStatus(Project.Status.ARCHIVED);
        projectRepository.save(project);
    }
    
    public ProjectDto getProject(UUID projectId, Long userId) {
        Project project = projectRepository.findById(projectId)
            .orElseThrow(() -> new RuntimeException("Project not found"));
        
        // Check visibility
        if (project.getVisibility() == Project.Visibility.PRIVATE && 
            !canViewProject(project, userId)) {
            throw new RuntimeException("Project not found");
        }
        
        return convertToDto(project, userId);
    }
    
    public ProjectDto getProjectBySlug(String slug, Long userId) {
        Project project = projectRepository.findBySlugAndTenantKey(slug, "default")
            .orElseThrow(() -> new RuntimeException("Project not found"));
        
        // Check visibility
        if (project.getVisibility() == Project.Visibility.PRIVATE && 
            !canViewProject(project, userId)) {
            throw new RuntimeException("Project not found");
        }
        
        return convertToDto(project, userId);
    }
    
    public Page<ProjectDto> getUserProjects(Long userId, Pageable pageable) {
        Page<Project> projects = projectRepository.findByOwnerUserIdOrderByUpdatedAtDesc(userId, pageable);
        return projects.map(project -> convertToDto(project, userId));
    }
    
    public Page<ProjectDto> getPublicProjects(String search, List<String> tags, String sort, Pageable pageable) {
        Page<Project> projects;
        
        if (search != null && !search.trim().isEmpty()) {
            projects = projectRepository.searchProjects(
                search.trim(), 
                Project.Visibility.PUBLIC, 
                Project.Status.ACTIVE, 
                pageable
            );
        } else if (tags != null && !tags.isEmpty()) {
            projects = projectRepository.findByTagsOverlap(
                tags, 
                Project.Visibility.PUBLIC, 
                Project.Status.ACTIVE, 
                pageable
            );
        } else {
            projects = projectRepository.findByVisibilityAndStatusOrderByUpdatedAtDesc(
                Project.Visibility.PUBLIC, 
                Project.Status.ACTIVE, 
                pageable
            );
        }
        
        return projects.map(project -> convertToDto(project, null));
    }
    
    // Collaborator management
    public ProjectCollaboratorDto addCollaborator(UUID projectId, AddCollaboratorRequest request, Long userId) {
        log.info("Adding collaborator to project: {} by user: {}", projectId, userId);
        
        Project project = projectRepository.findById(projectId)
            .orElseThrow(() -> new RuntimeException("Project not found"));
        
        // Check permissions
        if (!canEditProject(project, userId)) {
            throw new RuntimeException("Insufficient permissions");
        }
        
        // Check if user exists
        User collaboratorUser = userRepository.findById(request.getUserId())
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Check if already a collaborator
        if (collaboratorRepository.existsByProjectIdAndUserId(projectId, request.getUserId())) {
            throw new RuntimeException("User is already a collaborator");
        }
        
        ProjectCollaborator collaborator = new ProjectCollaborator();
        collaborator.setProjectId(projectId);
        collaborator.setUserId(request.getUserId());
        collaborator.setRole(request.getRole());
        collaborator.setAddedBy(userId);
        
        collaborator = collaboratorRepository.save(collaborator);
        return convertCollaboratorToDto(collaborator);
    }
    
    public void removeCollaborator(UUID projectId, Long collaboratorUserId, Long userId) {
        log.info("Removing collaborator from project: {} by user: {}", projectId, userId);
        
        Project project = projectRepository.findById(projectId)
            .orElseThrow(() -> new RuntimeException("Project not found"));
        
        // Check permissions
        if (!canEditProject(project, userId)) {
            throw new RuntimeException("Insufficient permissions");
        }
        
        // Don't allow removing the owner
        if (project.getOwnerUserId().equals(collaboratorUserId)) {
            throw new RuntimeException("Cannot remove project owner");
        }
        
        collaboratorRepository.deleteByProjectIdAndUserId(projectId, collaboratorUserId);
    }
    
    public List<ProjectCollaboratorDto> getProjectCollaborators(UUID projectId) {
        List<ProjectCollaborator> collaborators = collaboratorRepository.findByProjectIdOrderByCreatedAtAsc(projectId);
        return collaborators.stream()
            .map(this::convertCollaboratorToDto)
            .collect(Collectors.toList());
    }
    
    // Comments
    public ProjectCommentDto addComment(UUID projectId, CreateCommentRequest request, Long userId) {
        log.info("Adding comment to project: {} by user: {}", projectId, userId);
        
        Project project = projectRepository.findById(projectId)
            .orElseThrow(() -> new RuntimeException("Project not found"));
        
        // Check visibility
        if (project.getVisibility() == Project.Visibility.PRIVATE && 
            !canViewProject(project, userId)) {
            throw new RuntimeException("Project not found");
        }
        
        ProjectComment comment = new ProjectComment();
        comment.setProjectId(projectId);
        comment.setUserId(userId);
        comment.setParentId(request.getParentId());
        comment.setBody(request.getBody());
        
        comment = commentRepository.save(comment);
        
        // Create notification for project owner
        createNotification(project.getOwnerUserId(), "COMMENT", 
            String.format("{\"projectId\":\"%s\",\"commentId\":\"%s\",\"userId\":\"%s\"}", 
                projectId, comment.getId(), userId));
        
        return convertCommentToDto(comment, userId);
    }
    
    public void deleteComment(UUID commentId, Long userId) {
        log.info("Deleting comment: {} by user: {}", commentId, userId);
        
        ProjectComment comment = commentRepository.findById(commentId)
            .orElseThrow(() -> new RuntimeException("Comment not found"));
        
        // Check permissions
        if (!comment.getUserId().equals(userId) && !isAdmin(userId)) {
            throw new RuntimeException("Insufficient permissions");
        }
        
        comment.setSoftDelete(true);
        commentRepository.save(comment);
    }
    
    public Page<ProjectCommentDto> getProjectComments(UUID projectId, Pageable pageable, Long userId) {
        Page<ProjectComment> comments = commentRepository.findByProjectIdAndSoftDeleteFalseOrderByCreatedAtDesc(
            projectId, pageable);
        
        return comments.map(comment -> convertCommentToDto(comment, userId));
    }
    
    // Likes
    public boolean toggleLike(UUID projectId, Long userId) {
        log.info("Toggling like for project: {} by user: {}", projectId, userId);
        
        Project project = projectRepository.findById(projectId)
            .orElseThrow(() -> new RuntimeException("Project not found"));
        
        // Check visibility
        if (project.getVisibility() == Project.Visibility.PRIVATE && 
            !canViewProject(project, userId)) {
            throw new RuntimeException("Project not found");
        }
        
        Optional<ProjectLike> existingLike = likeRepository.findByProjectIdAndUserId(projectId, userId);
        
        if (existingLike.isPresent()) {
            likeRepository.delete(existingLike.get());
            return false; // Unliked
        } else {
            ProjectLike like = new ProjectLike();
            like.setProjectId(projectId);
            like.setUserId(userId);
            likeRepository.save(like);
            
            // Create notification for project owner
            createNotification(project.getOwnerUserId(), "LIKE", 
                String.format("{\"projectId\":\"%s\",\"userId\":\"%s\"}", projectId, userId));
            
            return true; // Liked
        }
    }
    
    public long getProjectLikesCount(UUID projectId) {
        return likeRepository.countByProjectId(projectId);
    }
    
    public boolean hasUserLiked(UUID projectId, Long userId) {
        return likeRepository.existsByProjectIdAndUserId(projectId, userId);
    }
    
    // Helper methods
    private String generateSlug(String title) {
        String baseSlug = title.toLowerCase()
            .replaceAll("[^a-z0-9\\s]", "")
            .replaceAll("\\s+", "-")
            .trim();
        
        if (baseSlug.length() > 50) {
            baseSlug = baseSlug.substring(0, 50);
            baseSlug = baseSlug.replaceAll("-+$", "");
        }
        
        String slug = baseSlug;
        int counter = 1;
        
        while (projectRepository.existsBySlugAndTenantKey(slug, "default")) {
            slug = baseSlug + "-" + counter;
            counter++;
        }
        
        return slug;
    }
    
    private void addOwnerAsCollaborator(UUID projectId, Long userId) {
        ProjectCollaborator owner = new ProjectCollaborator();
        owner.setProjectId(projectId);
        owner.setUserId(userId);
        owner.setRole(ProjectCollaborator.Role.OWNER);
        owner.setAddedBy(userId);
        collaboratorRepository.save(owner);
    }
    
    private void fetchAndSetGithubInfo(Project project, String repoFullName, Long userId) {
        // This would integrate with GitHub API
        // For now, just set basic info
        project.setRepoFullName(repoFullName);
        project.setRepoUrl("https://github.com/" + repoFullName);
    }
    
    private boolean canEditProject(Project project, Long userId) {
        return project.getOwnerUserId().equals(userId) || isAdmin(userId);
    }
    
    private boolean canViewProject(Project project, Long userId) {
        return project.getOwnerUserId().equals(userId) || 
               collaboratorRepository.existsByProjectIdAndUserId(project.getId(), userId) ||
               isAdmin(userId);
    }
    
    private boolean isAdmin(Long userId) {
        return userRepository.findById(userId)
            .map(user -> "ADMIN".equals(user.getRole()))
            .orElse(false);
    }
    
    private void createNotification(Long userId, String type, String payload) {
        // This would create a notification
        // Implementation depends on notification service
    }
    
    // Conversion methods
    private ProjectDto convertToDto(Project project, UUID currentUserId) {
        ProjectDto dto = new ProjectDto();
        dto.setId(project.getId());
        dto.setTenantKey(project.getTenantKey());
        dto.setOwnerUserId(project.getOwnerUserId());
        dto.setSlug(project.getSlug());
        dto.setSourceType(project.getSourceType());
        dto.setTitle(project.getTitle());
        dto.setShortDesc(project.getShortDesc());
        dto.setDescMarkdown(project.getDescMarkdown());
        dto.setCoverUrl(project.getCoverUrl());
        dto.setGalleryJson(project.getGalleryJson());
        dto.setRepoFullName(project.getRepoFullName());
        dto.setRepoUrl(project.getRepoUrl());
        dto.setDefaultBranch(project.getDefaultBranch());
        dto.setLiveUrl(project.getLiveUrl());
        dto.setTags(project.getTags());
        dto.setVisibility(project.getVisibility());
        dto.setPinnedOnProfile(project.getPinnedOnProfile());
        dto.setFeatured(project.getFeatured());
        dto.setStatus(project.getStatus());
        dto.setCreatedAt(project.getCreatedAt());
        dto.setUpdatedAt(project.getUpdatedAt());
        
        // Set additional fields
        if (currentUserId != null) {
            dto.setLikesCount(getProjectLikesCount(project.getId()));
            dto.setCommentsCount(commentRepository.countByProjectIdAndSoftDeleteFalse(project.getId()));
            dto.setUserLiked(hasUserLiked(project.getId(), currentUserId));
        }
        
        // Set owner info
        userRepository.findById(project.getOwnerUserId()).ifPresent(owner -> {
            dto.setOwnerName(owner.getName());
            dto.setOwnerEmail(owner.getEmail());
        });
        
        // Set collaborators
        dto.setCollaborators(getProjectCollaborators(project.getId()));
        
        return dto;
    }
    
    private ProjectCollaboratorDto convertCollaboratorToDto(ProjectCollaborator collaborator) {
        ProjectCollaboratorDto dto = new ProjectCollaboratorDto();
        dto.setId(collaborator.getId());
        dto.setProjectId(collaborator.getProjectId());
        dto.setUserId(collaborator.getUserId());
        dto.setRole(collaborator.getRole());
        dto.setAddedBy(collaborator.getAddedBy());
        dto.setCreatedAt(collaborator.getCreatedAt());
        
        // Set user info
        userRepository.findById(collaborator.getUserId()).ifPresent(user -> {
            dto.setUserName(user.getName());
            dto.setUserEmail(user.getEmail());
            dto.setUserRole(user.getRole());
        });
        
        return dto;
    }
    
    private ProjectCommentDto convertCommentToDto(ProjectComment comment, UUID currentUserId) {
        ProjectCommentDto dto = new ProjectCommentDto();
        dto.setId(comment.getId());
        dto.setProjectId(comment.getProjectId());
        dto.setUserId(comment.getUserId());
        dto.setParentId(comment.getParentId());
        dto.setBody(comment.getBody());
        dto.setCreatedAt(comment.getCreatedAt());
        dto.setUpdatedAt(comment.getUpdatedAt());
        
        // Set user info
        userRepository.findById(comment.getUserId()).ifPresent(user -> {
            dto.setUserName(user.getName());
            dto.setUserEmail(user.getEmail());
            dto.setUserRole(user.getRole());
        });
        
        // Set permissions
        dto.setCanDelete(comment.getUserId().equals(currentUserId) || isAdmin(currentUserId));
        
        return dto;
    }
}
