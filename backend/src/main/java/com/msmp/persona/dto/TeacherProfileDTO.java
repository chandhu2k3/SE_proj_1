package com.msmp.persona.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.UUID;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class TeacherProfileDTO {
    private UUID id;
    private UUID userId;
    private UUID schoolId;
    private String department;
    private String qualification;
    private LocalDate joinedDate;
}
