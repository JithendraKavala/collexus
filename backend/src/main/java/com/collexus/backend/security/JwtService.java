package com.collexus.backend.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.security.Key;
import java.time.Instant;
import java.util.Date;
import java.util.Map;

@Service
public class JwtService {
    private final Key key;
    
    @Value("${collexus.security.jwt.accessTtlMin}")
    private long accessTtlMin;
    
    @Value("${collexus.security.jwt.refreshTtlDays}")
    private long refreshTtlDays;

    public JwtService(@Value("${collexus.security.jwt.secret}") String secret) {
        this.key = Keys.hmacShaKeyFor(secret.getBytes());
    }

    public String generateAccessToken(String email, String role, String tenant) {
        Instant now = Instant.now();
        long expiresInSeconds = accessTtlMin * 60; // Convert minutes to seconds
        
        // Log the configuration values for debugging
        System.out.println("DEBUG: JWT Service - accessTtlMin: " + accessTtlMin + ", expiresInSeconds: " + expiresInSeconds);
        
        return Jwts.builder()
                .setSubject(email)
                .addClaims(Map.of(
                    "uid", email,
                    "role", role,
                    "tenant", tenant
                ))
                .setIssuedAt(Date.from(now))
                .setExpiration(Date.from(now.plusSeconds(expiresInSeconds)))
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }
    
    public String generateRefreshToken(String email, String role, String tenant) {
        Instant now = Instant.now();
        long expiresInSeconds = refreshTtlDays * 24 * 60 * 60; // Convert days to seconds
        
        // Log the configuration values for debugging
        System.out.println("DEBUG: JWT Service - refreshTtlDays: " + refreshTtlDays + ", expiresInSeconds: " + expiresInSeconds);
        
        return Jwts.builder()
                .setSubject(email)
                .addClaims(Map.of(
                    "uid", email,
                    "role", role,
                    "tenant", tenant,
                    "type", "refresh"
                ))
                .setIssuedAt(Date.from(now))
                .setExpiration(Date.from(now.plusSeconds(expiresInSeconds)))
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }

    public Jws<Claims> parse(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(token);
    }
    
    public boolean isRefreshToken(Claims claims) {
        return "refresh".equals(claims.get("type"));
    }
}

