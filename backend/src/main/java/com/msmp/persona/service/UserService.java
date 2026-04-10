package com.msmp.persona.service;

import com.msmp.persona.dto.UserDTO;
import com.msmp.persona.model.User;
import com.msmp.persona.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public UserDTO getCurrentUser(String email) {
        return userRepository.findByEmail(email)
                .map(this::mapToDTO)
                .orElseThrow();
    }

    public List<UserDTO> getUsersBySchool(UUID schoolId) {
        List<User> users;
        if (schoolId == null) {
            users = userRepository.findAll();
        } else {
            users = userRepository.findAllBySchoolId(schoolId);
        }
        return users.stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public UserDTO updateUser(UUID id, UserDTO userDTO) {
        User user = userRepository.findById(id).orElseThrow();
        user.setFirstName(userDTO.getFirstName());
        user.setLastName(userDTO.getLastName());
        user.setActive(userDTO.isActive());
        return mapToDTO(userRepository.save(user));
    }

    public void deleteUser(UUID id) {
        userRepository.deleteById(id);
    }

    private UserDTO mapToDTO(User user) {
        return UserDTO.builder()
                .id(user.getId())
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .role(user.getRole())
                .schoolId(user.getSchoolId())
                .isActive(user.isActive())
                .build();
    }
}
