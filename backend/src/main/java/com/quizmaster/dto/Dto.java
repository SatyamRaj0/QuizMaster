package com.quizmaster.dto;

import com.quizmaster.model.Quiz;
import com.quizmaster.model.Question;
import lombok.Data;
import lombok.Builder;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import jakarta.validation.constraints.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

public class Dto {

    @Data @NoArgsConstructor @AllArgsConstructor
    public static class RegisterRequest {
        @NotBlank public String username;
        @Email @NotBlank public String email;
        @NotBlank @Size(min = 6) public String password;
    }

    @Data @NoArgsConstructor @AllArgsConstructor
    public static class LoginRequest {
        @NotBlank public String username;
        @NotBlank public String password;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class AuthResponse {
        public String token;
        public Long id;
        public String username;
        public String email;
        public String role;
        public int totalPoints;
        public int quizzesCompleted;
        public int streak;
    }

    @Data @NoArgsConstructor @AllArgsConstructor
    public static class QuizRequest {
        @NotBlank public String title;
        public String description;
        public Quiz.Category category;
        public Quiz.Difficulty difficulty;
        public int timeLimitSeconds;
        public int passingScore;
        public List<QuestionRequest> questions;
    }

    @Data @NoArgsConstructor @AllArgsConstructor
    public static class QuestionRequest {
        @NotBlank public String text;
        public Question.QuestionType type;
        public List<String> options;
        @NotBlank public String correctAnswer;
        public String explanation;
        public int points;
        public int orderIndex;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class QuizSummaryResponse {
        public Long id;
        public String title;
        public String description;
        public Quiz.Category category;
        public Quiz.Difficulty difficulty;
        public int timeLimitSeconds;
        public int passingScore;
        public int questionCount;
        public int totalAttempts;
        public double averageScore;
        public String createdBy;
        public LocalDateTime createdAt;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class QuizDetailResponse {
        public Long id;
        public String title;
        public String description;
        public Quiz.Category category;
        public Quiz.Difficulty difficulty;
        public int timeLimitSeconds;
        public int passingScore;
        public int totalAttempts;
        public double averageScore;
        public String createdBy;
        public List<QuestionResponse> questions;
        public LocalDateTime createdAt;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class QuestionResponse {
        public Long id;
        public String text;
        public Question.QuestionType type;
        public List<String> options;
        public String explanation;
        public int points;
        public int orderIndex;
    }

    @Data @NoArgsConstructor @AllArgsConstructor
    public static class SubmitAttemptRequest {
        @NotNull public Long quizId;
        public Map<Long, String> answers;
        public int timeTakenSeconds;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class AttemptResultResponse {
        public Long attemptId;
        public int score;
        public int totalQuestions;
        public int correctAnswers;
        public double percentage;
        public boolean passed;
        public int timeTakenSeconds;
        public int pointsEarned;
        public List<AnswerFeedback> feedback;
        public LocalDateTime completedAt;

        @Data @Builder @NoArgsConstructor @AllArgsConstructor
        public static class AnswerFeedback {
            public Long questionId;
            public String questionText;
            public String userAnswer;
            public String correctAnswer;
            public boolean correct;
            public String explanation;
            public int pointsEarned;
        }
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class LeaderboardEntry {
        public int rank;
        public String username;
        public int totalPoints;
        public int quizzesCompleted;
        public int streak;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class UserStatsResponse {
        public Long id;
        public String username;
        public int totalPoints;
        public int quizzesCompleted;
        public int streak;
        public double averageScore;
        public int rank;
        public List<RecentAttempt> recentAttempts;

        @Data @Builder @NoArgsConstructor @AllArgsConstructor
        public static class RecentAttempt {
            public String quizTitle;
            public double percentage;
            public boolean passed;
            public int pointsEarned;
            public LocalDateTime completedAt;
        }
    }
}
