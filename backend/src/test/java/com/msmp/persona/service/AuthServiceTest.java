package com.msmp.persona.service;

import com.msmp.config.JwtService;
import com.msmp.persona.dto.AuthRequest;
import com.msmp.persona.dto.AuthResponse;
import com.msmp.persona.dto.RegisterRequest;
import com.msmp.persona.model.Role;
import com.msmp.persona.model.User;
import com.msmp.persona.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class AuthServiceTest {

    @Mock
    private UserRepository userRepository;
    @Mock
    private PasswordEncoder passwordEncoder;
    @Mock
    private JwtService jwtService;
    @Mock
    private AuthenticationManager authenticationManager;
    @Mock
    private UserDetailsService userDetailsService;

    @InjectMocks
    private AuthService authService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void register_ShouldReturnAuthResponse() {
        RegisterRequest request = RegisterRequest.builder()
                .email("test@test.com")
                .password("password")
                .firstName("John")
                .lastName("Doe")
                .role(Role.ADMIN)
                .build();

        User user = User.builder()
                .email(request.getEmail())
                .role(request.getRole())
                .build();

        UserDetails userDetails = mock(UserDetails.class);

        when(passwordEncoder.encode(any())).thenReturn("hashed_password");
        when(userRepository.save(any())).thenReturn(user);
        when(userDetailsService.loadUserByUsername(any())).thenReturn(userDetails);
        when(jwtService.generateToken(any())).thenReturn("jwt_token");

        AuthResponse response = authService.register(request);

        assertNotNull(response);
        assertEquals("jwt_token", response.getAccessToken());
        assertEquals(Role.ADMIN, response.getRole());
        verify(userRepository, times(1)).save(any());
    }

    @Test
    void authenticate_ShouldReturnAuthResponse() {
        AuthRequest request = AuthRequest.builder()
                .email("test@test.com")
                .password("password")
                .build();

        User user = User.builder()
                .email(request.getEmail())
                .role(Role.ADMIN)
                .build();

        UserDetails userDetails = mock(UserDetails.class);

        when(userRepository.findByEmail(any())).thenReturn(Optional.of(user));
        when(userDetailsService.loadUserByUsername(any())).thenReturn(userDetails);
        when(jwtService.generateToken(any())).thenReturn("jwt_token");

        AuthResponse response = authService.authenticate(request);

        assertNotNull(response);
        assertEquals("jwt_token", response.getAccessToken());
        verify(authenticationManager, times(1)).authenticate(any());
    }
}
