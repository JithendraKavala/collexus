package com.collexus.backend.bootstrap;

import com.collexus.backend.user.Role;
import com.collexus.backend.user.User;
import com.collexus.backend.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Set;

@Configuration
@RequiredArgsConstructor
public class AdminSeeder {
    private final UserRepository users;
    private final PasswordEncoder encoder;
    
    @Value("${collexus.admin.email}")
    private String email;
    
    @Value("${collexus.admin.name}")
    private String name;
    
    @Value("${collexus.admin.password}")
    private String password;

    @Bean
    ApplicationRunner seedAdmin() {
        return args -> {
            if (!users.existsByEmail(email)) {
                var user = User.builder()
                    .email(email)
                    .name(name)
                    .password(encoder.encode(password))
                    .roles(Set.of(Role.ADMIN))
                    .tenantKey("demo")
                    .status(User.UserStatus.ACTIVE)
                    .phone("0000000000") // Default phone for admin
                    .build();
                users.save(user);
                System.out.println("Admin user seeded: " + email);
            }
        };
    }
}

