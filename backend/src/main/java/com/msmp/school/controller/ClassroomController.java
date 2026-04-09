package com.msmp.school.controller;

import com.msmp.school.dto.ClassroomDTO;
import com.msmp.school.service.ClassroomService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/schools/{schoolId}/classrooms")
@RequiredArgsConstructor
public class ClassroomController {

    private final ClassroomService classroomService;

    @GetMapping
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_SUPER_ADMIN', 'ROLE_TEACHER')")
    public ResponseEntity<List<ClassroomDTO>> getClassrooms(@PathVariable UUID schoolId) {
        return ResponseEntity.ok(classroomService.getClassroomsBySchool(schoolId));
    }

    @PostMapping
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_SUPER_ADMIN')")
    public ResponseEntity<ClassroomDTO> createClassroom(@PathVariable UUID schoolId, @RequestBody ClassroomDTO classroomDTO) {
        classroomDTO.setSchoolId(schoolId);
        return ResponseEntity.ok(classroomService.createClassroom(classroomDTO));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_SUPER_ADMIN')")
    public ResponseEntity<ClassroomDTO> updateClassroom(@PathVariable UUID id, @RequestBody ClassroomDTO classroomDTO) {
        return ResponseEntity.ok(classroomService.updateClassroom(id, classroomDTO));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_SUPER_ADMIN')")
    public ResponseEntity<Void> deleteClassroom(@PathVariable UUID id) {
        classroomService.deleteClassroom(id);
        return ResponseEntity.noContent().build();
    }
}
