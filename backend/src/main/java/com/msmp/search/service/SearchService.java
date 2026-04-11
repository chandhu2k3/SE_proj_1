package com.msmp.search.service;

import com.msmp.persona.model.User;
import com.msmp.school.model.Announcement;
import com.msmp.school.model.School;
import jakarta.persistence.EntityManager;
import lombok.RequiredArgsConstructor;
import org.hibernate.search.mapper.orm.Search;
import org.hibernate.search.mapper.orm.session.SearchSession;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SearchService {

    private final EntityManager entityManager;

    @Transactional(readOnly = true)
    public List<?> search(String query, String type) {
        SearchSession searchSession = Search.session(entityManager);
        
        Class<?> targetClass;
        String[] fields;

        switch (type.toLowerCase()) {
            case "user":
                targetClass = User.class;
                fields = new String[]{"email", "firstName", "lastName"};
                break;
            case "school":
                targetClass = School.class;
                fields = new String[]{"name", "code"};
                break;
            case "announcement":
                targetClass = Announcement.class;
                fields = new String[]{"title", "content"};
                break;
            default:
                throw new IllegalArgumentException("Invalid search type: " + type);
        }

        return searchSession.search(targetClass)
                .where(f -> f.match().fields(fields).matching(query))
                .fetchHits(20);
    }
}
