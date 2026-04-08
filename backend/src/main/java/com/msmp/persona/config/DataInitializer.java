package com.msmp.persona.config;

import com.msmp.persona.model.Role;
import com.msmp.persona.model.User;
import com.msmp.persona.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.findByEmail("superadmin@msmp.com").isEmpty()) {
            User superAdmin = User.builder()
                    .email("superadmin@msmp.com")
                    .passwordHash(passwordEncoder.encode("superadmin123"))
                    .firstName("Super")
                    .lastName("Admin")
                    .role(Role.SUPER_ADMIN)
                    .isActive(true)
                    .build();
            userRepository.save(superAdmin);
            System.out.println("Default Super Admin created: superadmin@msmp.com / superadmin123");
        }
    }
}
