package com.collexus.backend.projects.controller;

import com.collexus.backend.projects.dto.ProjectDto;
import com.collexus.backend.projects.service.ProjectService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/public/projects")
@RequiredArgsConstructor
@Slf4j
public class PublicProjectController {
    
    private final ProjectService projectService;
    
    @GetMapping
    public ResponseEntity<Page<ProjectDto>> getPublicProjects(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) List<String> tag,
            @RequestParam(required = false) String dept,
            @RequestParam(defaultValue = "recent") String sort,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        
        // Determine sort field and direction
        String sortBy;
        Sort.Direction direction = Sort.Direction.DESC;
        
        switch (sort.toLowerCase()) {
            case "stars":
                sortBy = "githubStats.stars";
                break;
            case "upvotes":
                sortBy = "likesCount";
                break;
            case "recent":
            default:
                sortBy = "updatedAt";
                break;
        }
        
        Sort sortObj = Sort.by(direction, sortBy);
        Pageable pageable = PageRequest.of(page, size, sortObj);
        
        Page<ProjectDto> projects = projectService.getPublicProjects(q, tag, sort, pageable);
        return ResponseEntity.ok(projects);
    }
    
    @GetMapping("/{slug}")
    public ResponseEntity<ProjectDto> getPublicProjectBySlug(@PathVariable String slug) {
        ProjectDto project = projectService.getProjectBySlug(slug, null);
        return ResponseEntity.ok(project);
    }
    
    @GetMapping("/featured")
    public ResponseEntity<List<ProjectDto>> getFeaturedProjects() {
        // TODO: Implement featured projects endpoint
        return ResponseEntity.ok(List.of());
    }
    
    @GetMapping("/tags")
    public ResponseEntity<List<String>> getPopularTags() {
        // TODO: Implement popular tags endpoint
        return ResponseEntity.ok(List.of());
    }
}
