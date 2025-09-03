package com.collexus.backend.auth.dto;

public record LoginResponse(
    String accessToken,
    long expiresInSec,
    Long id,
    String name,
    String email,
    String role
) {}

