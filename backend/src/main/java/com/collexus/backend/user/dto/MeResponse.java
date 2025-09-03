package com.collexus.backend.user.dto;

public record MeResponse(
    Long id,
    String name,
    String email,
    String role
) {}

