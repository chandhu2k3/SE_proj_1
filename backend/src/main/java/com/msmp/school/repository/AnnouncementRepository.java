package com.msmp.school.repository;

import com.msmp.school.model.Announcement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.UUID;

@Repository
public interface AnnouncementRepository extends JpaRepository<Announcement, UUID> {
    List<Announcement> findAllBySchoolId(UUID schoolId);
    
    @Query("SELECT a FROM Announcement a WHERE a.schoolId = :schoolId AND (a.targetRole = :targetRole OR a.targetRole IS NULL)")
    List<Announcement> findAllBySchoolIdAndTargetRoleOrTargetRoleIsNull(@Param("schoolId") UUID schoolId, @Param("targetRole") String targetRole);
}
