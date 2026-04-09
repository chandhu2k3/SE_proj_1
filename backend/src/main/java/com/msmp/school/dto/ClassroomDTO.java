package com.msmp.school.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ClassroomDTO {
    private UUID id;
    private UUID schoolId;
    private String name;
    private String grade;
    private String section;
    private int capacity;
}
