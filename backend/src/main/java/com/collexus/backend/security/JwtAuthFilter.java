package com.collexus.backend.security;

import io.jsonwebtoken.Claims;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

@Component
public class JwtAuthFilter extends OncePerRequestFilter {
    private final JwtService jwtService;

    public JwtAuthFilter(JwtService jwtService) {
        this.jwtService = jwtService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        
        final String auth = request.getHeader(HttpHeaders.AUTHORIZATION);
        
        if (auth != null && auth.startsWith("Bearer ")) {
            String token = auth.substring(7);
            try {
                System.out.println("JWT Filter: Processing token: " + token.substring(0, Math.min(50, token.length())) + "...");
                
                Claims claims = jwtService.parse(token).getBody();
                System.out.println("JWT Filter: Token parsed successfully, claims: " + claims);
                
                // Skip refresh tokens in this filter
                if (jwtService.isRefreshToken(claims)) {
                    System.out.println("JWT Filter: Skipping refresh token");
                    chain.doFilter(request, response);
                    return;
                }
                
                String email = claims.getSubject();
                String role = (String) claims.get("role");
                System.out.println("JWT Filter: Setting authentication for email: " + email + ", role: " + role);
                
                var authToken = new UsernamePasswordAuthenticationToken(
                    email, 
                    null,
                    List.of(new SimpleGrantedAuthority("ROLE_" + role))
                );
                
                SecurityContextHolder.getContext().setAuthentication(authToken);
                System.out.println("JWT Filter: Authentication set successfully");
                
            } catch (Exception e) {
                System.out.println("JWT Filter: Error processing token: " + e.getMessage());
                e.printStackTrace();
                // Log error but don't throw - let the request continue
                // The security context will remain unauthenticated
            }
        } else {
            System.out.println("JWT Filter: No Authorization header or not Bearer token");
        }
        
        chain.doFilter(request, response);
    }
}

