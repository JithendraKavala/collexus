package com.collexus.backend.projects.controller;

import com.collexus.backend.projects.dto.*;
import com.collexus.backend.projects.service.ProjectService;
import com.collexus.backend.projects.service.GithubService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;


@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
@Slf4j
public class ProjectController {
    
    private final ProjectService projectService;
    private final GithubService githubService;
    
    // GitHub OAuth endpoints
    @GetMapping("/oauth/github/start")
    public ResponseEntity<String> startGithubAuth() {
        String authUrl = githubService.getGithubAuthUrl();
        return ResponseEntity.ok(authUrl);
    }
    
    @PostMapping("/oauth/github/callback")
    public ResponseEntity<ExternalAccountDto> githubCallback(
            @RequestParam String code,
            Authentication authentication) {
        Long userId = getUserIdFromAuth(authentication);
        ExternalAccountDto account = githubService.linkGithubAccount(code, userId);
        return ResponseEntity.ok(account);
    }
    
    @GetMapping("/github/status")
    public ResponseEntity<ExternalAccountDto> getGithubStatus(Authentication authentication) {
        Long userId = getUserIdFromAuth(authentication);
        ExternalAccountDto status = githubService.getGithubStatus(userId);
        return ResponseEntity.ok(status);
    }
    
    @PostMapping("/github/unlink")
    public ResponseEntity<Void> unlinkGithub(Authentication authentication) {
        Long userId = getUserIdFromAuth(authentication);
        githubService.unlinkGithubAccount(userId);
        return ResponseEntity.ok().build();
    }
    
    @GetMapping("/github/repos")
    public ResponseEntity<List<GithubRepoDto>> getGithubRepos(
            @RequestParam(required = false) String visibility,
            Authentication authentication) {
        Long userId = getUserIdFromAuth(authentication);
        List<GithubRepoDto> repos = githubService.getUserRepositories(userId, visibility);
        return ResponseEntity.ok(repos);
    }
    
    @PostMapping("/github/sync")
    public ResponseEntity<Void> syncGithubRepos(Authentication authentication) {
        Long userId = getUserIdFromAuth(authentication);
        githubService.syncUserRepositories(userId);
        return ResponseEntity.ok().build();
    }
    
    // Project CRUD endpoints
    @PostMapping
    public ResponseEntity<ProjectDto> createProject(
            @Valid @RequestBody CreateProjectRequest request,
            Authentication authentication) {
        Long userId = getUserIdFromAuth(authentication);
        ProjectDto project = projectService.createProject(request, userId);
        return ResponseEntity.ok(project);
    }
    
    @GetMapping("/mine")
    public ResponseEntity<Page<ProjectDto>> getMyProjects(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "updatedAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir,
            Authentication authentication) {
        Long userId = getUserIdFromAuth(authentication);
        
        Sort sort = sortDir.equalsIgnoreCase("desc") ? 
            Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        
        Page<ProjectDto> projects = projectService.getUserProjects(userId, pageable);
        return ResponseEntity.ok(projects);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ProjectDto> getProject(
            @PathVariable UUID id,
            Authentication authentication) {
        Long userId = getUserIdFromAuth(authentication);
        ProjectDto project = projectService.getProject(id, userId);
        return ResponseEntity.ok(project);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<ProjectDto> updateProject(
            @PathVariable UUID id,
            @Valid @RequestBody UpdateProjectRequest request,
            Authentication authentication) {
        Long userId = getUserIdFromAuth(authentication);
        ProjectDto project = projectService.updateProject(id, request, userId);
        return ResponseEntity.ok(project);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProject(
            @PathVariable UUID id,
            Authentication authentication) {
        Long userId = getUserIdFromAuth(authentication);
        projectService.deleteProject(id, userId);
        return ResponseEntity.ok().build();
    }
    
    // Collaborator endpoints
    @GetMapping("/{id}/collaborators")
    public ResponseEntity<List<ProjectCollaboratorDto>> getCollaborators(@PathVariable UUID id) {
        List<ProjectCollaboratorDto> collaborators = projectService.getProjectCollaborators(id);
        return ResponseEntity.ok(collaborators);
    }
    
    @PostMapping("/{id}/collaborators")
    public ResponseEntity<ProjectCollaboratorDto> addCollaborator(
            @PathVariable UUID id,
            @Valid @RequestBody AddCollaboratorRequest request,
            Authentication authentication) {
        Long userId = getUserIdFromAuth(authentication);
        ProjectCollaboratorDto collaborator = projectService.addCollaborator(id, request, userId);
        return ResponseEntity.ok(collaborator);
    }
    
    @DeleteMapping("/{id}/collaborators/{userId}")
    public ResponseEntity<Void> removeCollaborator(
            @PathVariable UUID id,
            @PathVariable Long userId,
            Authentication authentication) {
        UUID currentUserId = getUserIdFromAuth(authentication);
        projectService.removeCollaborator(id, userId, currentUserId);
        return ResponseEntity.ok().build();
    }
    
    // Engagement endpoints
    @PostMapping("/{id}/like")
    public ResponseEntity<Boolean> toggleLike(
            @PathVariable UUID id,
            Authentication authentication) {
        Long userId = getUserIdFromAuth(authentication);
        boolean liked = projectService.toggleLike(id, userId);
        return ResponseEntity.ok(liked);
    }
    
    @GetMapping("/{id}/likes/count")
    public ResponseEntity<Long> getLikesCount(@PathVariable UUID id) {
        long count = projectService.getProjectLikesCount(id);
        return ResponseEntity.ok(count);
    }
    
    @GetMapping("/{id}/comments")
    public ResponseEntity<Page<ProjectCommentDto>> getComments(
            @PathVariable UUID id,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            Authentication authentication) {
        Long userId = getUserIdFromAuth(authentication);
        Pageable pageable = PageRequest.of(page, size);
        Page<ProjectCommentDto> comments = projectService.getProjectComments(id, pageable, userId);
        return ResponseEntity.ok(comments);
    }
    
    @PostMapping("/{id}/comments")
    public ResponseEntity<ProjectCommentDto> addComment(
            @PathVariable UUID id,
            @Valid @RequestBody CreateCommentRequest request,
            Authentication authentication) {
        Long userId = getUserIdFromAuth(authentication);
        ProjectCommentDto comment = projectService.addComment(id, request, userId);
        return ResponseEntity.ok(comment);
    }
    
    @DeleteMapping("/comments/{commentId}")
    public ResponseEntity<Void> deleteComment(
            @PathVariable UUID commentId,
            Authentication authentication) {
        Long userId = getUserIdFromAuth(authentication);
        projectService.deleteComment(commentId, userId);
        return ResponseEntity.ok().build();
    }
    
    // Admin endpoints
    @PostMapping("/{id}/feature")
    public ResponseEntity<Void> toggleFeature(
            @PathVariable UUID id,
            Authentication authentication) {
        // TODO: Implement admin feature toggle
        return ResponseEntity.ok().build();
    }
    
    @PostMapping("/{id}/status")
    public ResponseEntity<Void> updateStatus(
            @PathVariable UUID id,
            @RequestParam String status,
            Authentication authentication) {
        // TODO: Implement admin status update
        return ResponseEntity.ok().build();
    }
    
    // Helper method
    private UUID getUserIdFromAuth(Authentication authentication) {
        // This would extract user ID from JWT token
        // For now, return a mock UUID
        return UUID.randomUUID();
    }
}
