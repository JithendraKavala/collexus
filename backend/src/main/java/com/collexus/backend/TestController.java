package com.collexus.backend;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.Map;

@RestController
@RequestMapping("/api/test")
public class TestController {
    
    @GetMapping("/hello")
    public ResponseEntity<Map<String, Object>> hello() {
        return ResponseEntity.ok(Map.of(
            "message", "Hello from Test Controller!",
            "timestamp", System.currentTimeMillis(),
            "status", "working"
        ));
    }
    
    @GetMapping("/admissions-test")
    public ResponseEntity<Map<String, Object>> admissionsTest() {
        return ResponseEntity.ok(Map.of(
            "message", "Admissions endpoint test",
            "data", Map.of(
                "courses", "B.Tech, M.Tech, Pharmacy, Diploma",
                "status", "working"
            )
        ));
    }
}

