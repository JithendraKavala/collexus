package com.collexus.backend.projects.dto;

import com.collexus.backend.projects.entity.ExternalAccount;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;


@Data
public class ExternalAccountDto {
    private UUID id;
    private Long userId;
    private ExternalAccount.Provider provider;
    private String providerUserId;
    private String username;
    private String avatarUrl;
    private List<String> scopes;
    private LocalDateTime linkedAt;
    private LocalDateTime lastSyncAt;
    private Boolean revoked;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
