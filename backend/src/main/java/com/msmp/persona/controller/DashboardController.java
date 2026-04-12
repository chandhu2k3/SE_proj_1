package com.msmp.persona.controller;

import com.msmp.persona.dto.DashboardResponse;
import com.msmp.persona.model.User;
import com.msmp.persona.repository.UserRepository;
import com.msmp.persona.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<?> getDashboardData(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(401).body("Not authenticated");
        }
        try {
            User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found: " + authentication.getName()));
            return ResponseEntity.ok(dashboardService.getDashboardData(user));
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error loading dashboard: " + e.getMessage());
        }
    }
}
