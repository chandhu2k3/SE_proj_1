package com.msmp.school.controller;

import com.msmp.persona.model.User;
import com.msmp.persona.repository.UserRepository;
import com.msmp.school.dto.AnnouncementDTO;
import com.msmp.school.service.AnnouncementService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/schools/{schoolId}/announcements")
@RequiredArgsConstructor
public class AnnouncementController {

    private final AnnouncementService announcementService;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<List<AnnouncementDTO>> getAnnouncements(
            @PathVariable UUID schoolId,
            Authentication authentication
    ) {
        User user = userRepository.findByEmail(authentication.getName()).orElseThrow();
        return ResponseEntity.ok(announcementService.getAnnouncementsBySchoolAndRole(schoolId, user.getRole().name()));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER', 'SUPER_ADMIN')")
    public ResponseEntity<AnnouncementDTO> createAnnouncement(
            @PathVariable UUID schoolId,
            @RequestBody AnnouncementDTO announcementDTO,
            Authentication authentication
    ) {
        User user = userRepository.findByEmail(authentication.getName()).orElseThrow();
        announcementDTO.setSchoolId(schoolId);
        announcementDTO.setAuthorId(user.getId());
        return ResponseEntity.ok(announcementService.createAnnouncement(announcementDTO));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN')")
    public ResponseEntity<Void> deleteAnnouncement(@PathVariable UUID id) {
        announcementService.deleteAnnouncement(id);
        return ResponseEntity.noContent().build();
    }
}
