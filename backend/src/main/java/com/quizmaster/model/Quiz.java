package com.quizmaster.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "quizzes")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Quiz {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(length = 1000)
    private String description;

    @Enumerated(EnumType.STRING)
    private Category category;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private Difficulty difficulty = Difficulty.MEDIUM;

    @Builder.Default
    private int timeLimitSeconds = 300;

    @Builder.Default
    private int passingScore = 70;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "created_by")
    private User createdBy;

    @OneToMany(mappedBy = "quiz", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Question> questions;

    @Builder.Default
    private int totalAttempts = 0;

    @Builder.Default
    private double averageScore = 0.0;

    @Builder.Default
    private boolean published = true;

    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    public enum Category {
        SCIENCE, TECHNOLOGY, MATHEMATICS, HISTORY, GEOGRAPHY,
        LITERATURE, SPORTS, MUSIC, MOVIES, GENERAL
    }

    public enum Difficulty {
        EASY, MEDIUM, HARD, EXPERT
    }
}
