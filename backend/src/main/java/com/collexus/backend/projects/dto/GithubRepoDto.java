package com.collexus.backend.projects.dto;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class GithubRepoDto {
    private String fullName;
    private String name;
    private String description;
    private String htmlUrl;
    private String cloneUrl;
    private String defaultBranch;
    private String language;
    private Integer stars;
    private Integer forks;
    private Integer watchers;
    private List<String> topics;
    private LocalDateTime pushedAt;
    private LocalDateTime updatedAt;
    private Boolean isPrivate;
    private Boolean isFork;
    private String ownerLogin;
    private String ownerAvatarUrl;
}
