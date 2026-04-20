package com.quizmaster.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.Map;

@Entity
@Table(name = "quiz_attempts")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class QuizAttempt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "quiz_id", nullable = false)
    private Quiz quiz;

    @Builder.Default
    private int score = 0;

    @Builder.Default
    private int totalQuestions = 0;

    @Builder.Default
    private int correctAnswers = 0;

    @Builder.Default
    private double percentage = 0.0;

    @Builder.Default
    private boolean passed = false;

    @Builder.Default
    private int timeTakenSeconds = 0;

    @Builder.Default
    private int pointsEarned = 0;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "attempt_answers", joinColumns = @JoinColumn(name = "attempt_id"))
    @MapKeyColumn(name = "question_id")
    @Column(name = "user_answer")
    private Map<Long, String> answers;

    @Builder.Default
    private LocalDateTime completedAt = LocalDateTime.now();
}
