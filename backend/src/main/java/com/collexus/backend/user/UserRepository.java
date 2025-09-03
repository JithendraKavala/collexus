package com.collexus.backend.user;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.Set;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    Optional<User> findByEmail(String email);
    
    Optional<User> findByPhone(String phone);
    
    @Query("SELECT u FROM User u JOIN u.roles r WHERE u.tenantKey = :tenantKey AND r = :role")
    List<User> findByTenantKeyAndRole(@Param("tenantKey") String tenantKey, @Param("role") Role role);
    
    @Query("SELECT u FROM User u JOIN u.roles r WHERE u.tenantKey = :tenantKey AND r IN :roles")
    List<User> findByTenantKeyAndRolesIn(@Param("tenantKey") String tenantKey, @Param("roles") Set<Role> roles);
    
    @Query("SELECT COUNT(u) FROM User u JOIN u.roles r WHERE r = :role")
    long countByRolesContaining(@Param("role") Role role);
    
    boolean existsByEmail(String email);
}

