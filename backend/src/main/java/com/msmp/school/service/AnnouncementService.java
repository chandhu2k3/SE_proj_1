package com.msmp.school.service;

import com.msmp.school.dto.AnnouncementDTO;
import com.msmp.school.model.Announcement;
import com.msmp.school.repository.AnnouncementRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AnnouncementService {

    private final AnnouncementRepository announcementRepository;

    public List<AnnouncementDTO> getAnnouncementsBySchoolAndRole(UUID schoolId, String role) {
        // Everyone in the same school can see all announcements for that school
        List<Announcement> announcements = announcementRepository.findAllBySchoolId(schoolId);
        return announcements.stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public AnnouncementDTO createAnnouncement(AnnouncementDTO dto) {
        Announcement announcement = Announcement.builder()
                .schoolId(dto.getSchoolId())
                .title(dto.getTitle())
                .content(dto.getContent())
                .authorId(dto.getAuthorId())
                .targetRole(dto.getTargetRole())
                .build();
        return mapToDTO(announcementRepository.save(announcement));
    }

    public void deleteAnnouncement(UUID id) {
        announcementRepository.deleteById(id);
    }

    private AnnouncementDTO mapToDTO(Announcement announcement) {
        return AnnouncementDTO.builder()
                .id(announcement.getId())
                .schoolId(announcement.getSchoolId())
                .title(announcement.getTitle())
                .content(announcement.getContent())
                .authorId(announcement.getAuthorId())
                .targetRole(announcement.getTargetRole())
                .createdAt(announcement.getCreatedAt())
                .build();
    }
}
