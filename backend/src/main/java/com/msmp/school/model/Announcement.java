package com.msmp.school.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.search.mapper.pojo.mapping.definition.annotation.FullTextField;
import org.hibernate.search.mapper.pojo.mapping.definition.annotation.Indexed;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "announcements")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Indexed
public class Announcement {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private UUID schoolId;

    @Column(nullable = false)
    @FullTextField
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    @FullTextField
    private String content;

    @Column(nullable = false)
    private UUID authorId;

    private String targetRole; // NULL means all roles

    @CreationTimestamp
    private LocalDateTime createdAt;
}
