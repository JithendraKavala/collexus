package com.collexus.backend.util;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import java.security.SecureRandom;

public class PasswordUtil {
    
    private static final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
    private static final SecureRandom random = new SecureRandom();
    
    /**
     * Generate a BCrypt hash for a plain text password
     */
    public static String encodePassword(String plainPassword) {
        return encoder.encode(plainPassword);
    }
    
    /**
     * Verify a plain text password against a BCrypt hash
     */
    public static boolean matches(String plainPassword, String encodedPassword) {
        return encoder.matches(plainPassword, encodedPassword);
    }
    
    /**
     * Generate a temporary password for new student enrollments
     * Format: First letter of first name + Last name + Random 4 digits
     */
    public static String generateTemporaryPassword(String firstName, String lastName) {
        if (firstName == null || firstName.isEmpty() || lastName == null || lastName.isEmpty()) {
            // Fallback to generic password if names are not available
            return "Student" + (1000 + random.nextInt(9000));
        }
        
        String firstInitial = firstName.substring(0, 1).toUpperCase();
        String lastPart = lastName.length() > 6 ? lastName.substring(0, 6) : lastName;
        String randomDigits = String.format("%04d", random.nextInt(10000));
        
        return firstInitial + lastPart + randomDigits;
    }
    
    /**
     * Generate a generic temporary password
     */
    public static String generateTemporaryPassword() {
        return "Student" + (1000 + random.nextInt(9000));
    }
    
    /**
     * Main method to generate password hashes (for development use)
     */
    public static void main(String[] args) {
        if (args.length > 0) {
            String password = args[0];
            String encoded = encodePassword(password);
            System.out.println("Password: " + password);
            System.out.println("BCrypt Hash: " + encoded);
            System.out.println("Verification: " + matches(password, encoded));
        } else {
            System.out.println("Usage: java PasswordUtil <password>");
            System.out.println("Example: java PasswordUtil Admin@123");
        }
    }
}


