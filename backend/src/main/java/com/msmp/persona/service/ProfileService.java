package com.msmp.persona.service;

import com.msmp.persona.dto.StudentProfileDTO;
import com.msmp.persona.dto.TeacherProfileDTO;
import com.msmp.persona.model.StudentProfile;
import com.msmp.persona.model.TeacherProfile;
import com.msmp.persona.repository.StudentProfileRepository;
import com.msmp.persona.repository.TeacherProfileRepository;
import com.msmp.persona.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final TeacherProfileRepository teacherProfileRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final UserRepository userRepository;

    public TeacherProfileDTO getTeacherProfile(UUID userId) {
        return teacherProfileRepository.findByUserId(userId)
                .map(this::mapTeacherToDTO)
                .orElseThrow();
    }

    public StudentProfileDTO getStudentProfile(UUID userId) {
        return studentProfileRepository.findByUserId(userId)
                .map(this::mapStudentToDTO)
                .orElseThrow();
    }

    public TeacherProfileDTO updateTeacherProfile(UUID userId, TeacherProfileDTO dto) {
        TeacherProfile profile = teacherProfileRepository.findByUserId(userId).orElseThrow();
        profile.setDepartment(dto.getDepartment());
        profile.setQualification(dto.getQualification());
        profile.setJoinedDate(dto.getJoinedDate());
        return mapTeacherToDTO(teacherProfileRepository.save(profile));
    }

    public StudentProfileDTO updateStudentProfile(UUID userId, StudentProfileDTO dto) {
        StudentProfile profile = studentProfileRepository.findByUserId(userId).orElseThrow();
        profile.setGuardianName(dto.getGuardianName());
        profile.setGuardianPhone(dto.getGuardianPhone());
        profile.setDateOfBirth(dto.getDateOfBirth());
        return mapStudentToDTO(studentProfileRepository.save(profile));
    }

    private TeacherProfileDTO mapTeacherToDTO(TeacherProfile profile) {
        return TeacherProfileDTO.builder()
                .id(profile.getId())
                .userId(profile.getUser().getId())
                .schoolId(profile.getSchoolId())
                .department(profile.getDepartment())
                .qualification(profile.getQualification())
                .joinedDate(profile.getJoinedDate())
                .build();
    }

    private StudentProfileDTO mapStudentToDTO(StudentProfile profile) {
        return StudentProfileDTO.builder()
                .id(profile.getId())
                .userId(profile.getUser().getId())
                .schoolId(profile.getSchoolId())
                .classroomId(profile.getClassroomId())
                .enrollmentNo(profile.getEnrollmentNo())
                .dateOfBirth(profile.getDateOfBirth())
                .guardianName(profile.getGuardianName())
                .guardianPhone(profile.getGuardianPhone())
                .build();
    }
}
