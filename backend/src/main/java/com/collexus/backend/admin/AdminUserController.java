package com.collexus.backend.admin;

import com.collexus.backend.admin.dto.CreateUserRequest;
import com.collexus.backend.user.Role;
import com.collexus.backend.user.User;
import com.collexus.backend.user.UserRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Set;

@RestController
@RequestMapping("/api")
public class AdminUserController {
    private final UserRepository users;
    private final PasswordEncoder encoder;

    public AdminUserController(UserRepository users, PasswordEncoder encoder) {
        this.users = users;
        this.encoder = encoder;
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers() {
        var allUsers = users.findAll().stream()
            .map(user -> Map.of(
                "id", user.getId(),
                "name", user.getName(),
                "email", user.getEmail(),
                "role", user.getRole().name(),
                "active", user.isActive()
            ))
            .toList();
        
        return ResponseEntity.ok(allUsers);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/admin/users")
    public ResponseEntity<?> getAllAdminUsers() {
        var allUsers = users.findAll().stream()
            .map(user -> Map.of(
                "id", user.getId(),
                "name", user.getName(),
                "email", user.getEmail(),
                "role", user.getRole().name(),
                "active", user.isActive()
            ))
            .toList();
        
        return ResponseEntity.ok(allUsers);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/admin/users")
    public ResponseEntity<?> create(@RequestBody @Valid CreateUserRequest req) {
        if (users.existsByEmail(req.email())) {
            return ResponseEntity.badRequest().body(Map.of("error", "email_exists"));
        }
        
        var user = User.builder()
            .name(req.name())
            .email(req.email())
            .password(encoder.encode(req.password()))
            .roles(Set.of(req.role()))
            .tenantKey("demo")
            .status(User.UserStatus.ACTIVE)
            .phone("0000000000") // Default phone
            .build();
        
        users.save(user);
        
        return ResponseEntity.ok(Map.of(
            "id", user.getId(),
            "email", user.getEmail()
        ));
    }
}

