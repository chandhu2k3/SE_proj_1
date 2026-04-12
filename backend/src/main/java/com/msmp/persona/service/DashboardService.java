package com.msmp.persona.service;

import com.msmp.persona.dto.DashboardResponse;
import com.msmp.persona.model.User;
import com.msmp.persona.repository.UserRepository;
import com.msmp.school.repository.SchoolRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final UserRepository userRepository;
    private final SchoolRepository schoolRepository;

    // @Cacheable(value = "dashboard", key = "#user.id")
    public DashboardResponse getDashboardData(User user) {
        Map<String, Long> stats = new HashMap<>();
        String welcomeMessage = "Welcome, " + user.getFirstName() + "!";

        switch (user.getRole()) {
            case SUPER_ADMIN:
                stats.put("totalSchools", schoolRepository.count());
                stats.put("totalUsers", userRepository.count());
                break;
            case ADMIN:
                if (user.getSchoolId() != null) {
                    stats.put("totalUsersInSchool", userRepository.findAllBySchoolId(user.getSchoolId()).stream().count());
                }
                break;
            case TEACHER:
                welcomeMessage = "Welcome, Teacher " + user.getLastName();
                break;
            case STUDENT:
                welcomeMessage = "Welcome to your student portal, " + user.getFirstName();
                break;
        }

        return DashboardResponse.builder()
                .welcomeMessage(welcomeMessage)
                .stats(stats)
                .build();
    }
}
