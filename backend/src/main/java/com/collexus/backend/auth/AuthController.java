package com.collexus.backend.auth;

import com.collexus.backend.auth.dto.LoginRequest;
import com.collexus.backend.auth.dto.LoginResponse;
import com.collexus.backend.security.JwtService;
import com.collexus.backend.user.User;
import com.collexus.backend.user.UserRepository;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

  private final AuthenticationManager authManager;
  private final UserRepository users;
  private final JwtService jwt;

  @Value("${collexus.security.jwt.refreshTtlDays}") 
  private int refreshDays;
  @Value("${collexus.security.jwt.accessTtlMin:1440}")
  private long accessTtlMin;
  @Value("${collexus.security.jwt.refreshCookieName}") 
  private String refreshCookieName;
  @Value("${collexus.security.jwt.cookieDomain}") 
  private String cookieDomain;
  @Value("${collexus.security.jwt.secureCookie}") 
  private boolean secureCookie;

  @PostMapping("/login")
  public ResponseEntity<LoginResponse> login(@RequestBody @Valid LoginRequest req, HttpServletResponse resp) {
    Authentication auth = authManager.authenticate(new UsernamePasswordAuthenticationToken(req.email(), req.password()));
    String email = ((UserDetails) auth.getPrincipal()).getUsername();
    User u = users.findByEmail(email).orElseThrow();
    
    // Get the first role for JWT generation (backward compatibility)
    String role = u.getRole() != null ? u.getRole().name() : "USER";
    String access = jwt.generateAccessToken(u.getEmail(), role, u.getTenantKey());

    // create refresh cookie (opaque: we reuse access gen for simplicity; in prod use a separate refresh token id/store)
    Cookie cookie = new Cookie(refreshCookieName, access);
    cookie.setHttpOnly(true);
    cookie.setSecure(secureCookie);
    cookie.setPath("/auth");
    cookie.setMaxAge((int) Duration.ofDays(refreshDays).getSeconds());
    cookie.setDomain(cookieDomain);
    cookie.setAttribute("SameSite", "Lax");
    resp.addCookie(cookie);

    // Debug: Log the actual values
    System.out.println("DEBUG: accessTtlMin = " + accessTtlMin + ", expiresInSec = " + (accessTtlMin * 60));
    
    // Use the configured expiration time
    long expiresInSec = accessTtlMin * 60; // Convert minutes to seconds
    
    return ResponseEntity.ok(new LoginResponse(access, expiresInSec, u.getId(), u.getName(), u.getEmail(), role));
  }

  @PostMapping("/refresh")
  public ResponseEntity<Map<String,String>> refresh(@CookieValue(name = "${collexus.security.jwt.refreshCookieName}", required = false) String rt) {
    if (rt == null) return ResponseEntity.status(401).body(Map.of("error","no_refresh_cookie"));
    try {
      var claims = jwt.parse(rt).getBody();
      String email = claims.getSubject();
      var u = users.findByEmail(email).orElseThrow();
      
      // Get the first role for JWT generation (backward compatibility)
      String role = u.getRole() != null ? u.getRole().name() : "USER";
      String access = jwt.generateAccessToken(u.getEmail(), role, u.getTenantKey());
      return ResponseEntity.ok(Map.of("accessToken", access));
    } catch (Exception e) {
      return ResponseEntity.status(401).body(Map.of("error","invalid_refresh"));
    }
  }

  @PostMapping("/logout")
  public ResponseEntity<?> logout(HttpServletResponse resp) {
    Cookie cookie = new Cookie(refreshCookieName, "");
    cookie.setHttpOnly(true);
    cookie.setSecure(secureCookie);
    cookie.setPath("/auth");
    cookie.setMaxAge(0);
    cookie.setDomain(cookieDomain);
    cookie.setAttribute("SameSite", "Lax");
    resp.addCookie(cookie);
    return ResponseEntity.ok(Map.of("ok",true));
  }

  @PostMapping("/debug")
  public ResponseEntity<Map<String, Object>> debug(@RequestBody Map<String, String> req) {
    try {
      String email = req.get("email");
      var user = users.findByEmail(email).orElse(null);
      
      if (user == null) {
        return ResponseEntity.ok(Map.of("error", "User not found"));
      }
      
      Map<String, Object> debug = new HashMap<>();
      debug.put("id", user.getId());
      debug.put("email", user.getEmail());
      debug.put("name", user.getName());
      debug.put("password", user.getPassword() != null ? "***" : null);
      debug.put("roles", user.getRoles());
      debug.put("rolesSize", user.getRoles() != null ? user.getRoles().size() : 0);
      debug.put("isActive", user.isActive());
      debug.put("status", user.getStatus());
      
      return ResponseEntity.ok(debug);
    } catch (Exception e) {
      return ResponseEntity.ok(Map.of("error", e.getMessage(), "stackTrace", e.getStackTrace()));
    }
  }
  
  @GetMapping("/config-debug")
  public ResponseEntity<Map<String, Object>> configDebug() {
    Map<String, Object> config = new HashMap<>();
    config.put("accessTtlMin", accessTtlMin);
    config.put("refreshDays", refreshDays);
    config.put("calculatedExpiresInSec", accessTtlMin * 60);
    return ResponseEntity.ok(config);
  }
}

