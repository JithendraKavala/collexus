package com.collexus.backend;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.Map;

@RestController
public class SimpleController {
    
    @GetMapping("/simple")
    public ResponseEntity<Map<String, Object>> simple() {
        return ResponseEntity.ok(Map.of(
            "message", "Simple endpoint working!",
            "timestamp", System.currentTimeMillis(),
            "status", "success"
        ));
    }
    
    @GetMapping("/api/simple")
    public ResponseEntity<Map<String, Object>> apiSimple() {
        return ResponseEntity.ok(Map.of(
            "message", "API Simple endpoint working!",
            "timestamp", System.currentTimeMillis(),
            "status", "success"
        ));
    }
}
