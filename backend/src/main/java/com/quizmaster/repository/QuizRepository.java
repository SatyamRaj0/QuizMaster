package com.quizmaster.repository;

import com.quizmaster.model.Quiz;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface QuizRepository extends JpaRepository<Quiz, Long> {
    List<Quiz> findByPublishedTrue();
    List<Quiz> findByCategoryAndPublishedTrue(Quiz.Category category);
    List<Quiz> findByDifficultyAndPublishedTrue(Quiz.Difficulty difficulty);
    List<Quiz> findByCreatedById(Long userId);

    @Query("SELECT q FROM Quiz q WHERE q.published = true AND " +
           "(LOWER(q.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(q.description) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    List<Quiz> searchByKeyword(@Param("keyword") String keyword);
}
