package com.msmp.persona.dto;

import com.msmp.persona.model.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class UserDTO {
    private UUID id;
    private String email;
    private String firstName;
    private String lastName;
    private Role role;
    private UUID schoolId;

    @com.fasterxml.jackson.annotation.JsonProperty("isActive")
    private boolean isActive;
}
