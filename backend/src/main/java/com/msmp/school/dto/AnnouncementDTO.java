package com.msmp.school.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AnnouncementDTO {
    private UUID id;
    private UUID schoolId;
    private String title;
    private String content;
    private UUID authorId;
    private String targetRole;
    private LocalDateTime createdAt;
}
