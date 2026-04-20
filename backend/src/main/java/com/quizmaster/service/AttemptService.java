package com.quizmaster.service;

import com.quizmaster.dto.Dto;
import com.quizmaster.model.*;
import com.quizmaster.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AttemptService {

    private final QuizAttemptRepository attemptRepository;
    private final QuizRepository quizRepository;
    private final UserRepository userRepository;

    @Transactional
    public Dto.AttemptResultResponse submitAttempt(Dto.SubmitAttemptRequest request, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Quiz quiz = quizRepository.findById(request.getQuizId())
                .orElseThrow(() -> new RuntimeException("Quiz not found"));

        List<Question> questions = quiz.getQuestions();
        Map<Long, String> answers = request.getAnswers() != null ? request.getAnswers() : new HashMap<>();

        int totalPoints = 0;
        int earnedPoints = 0;
        int correctCount = 0;

        List<Dto.AttemptResultResponse.AnswerFeedback> feedbackList = new ArrayList<>();

        for (Question q : questions) {
            totalPoints += q.getPoints();
            String userAnswer = answers.get(q.getId());
            boolean correct = userAnswer != null &&
                    userAnswer.trim().equalsIgnoreCase(q.getCorrectAnswer().trim());

            int pointsForQ = correct ? q.getPoints() : 0;
            if (correct) {
                earnedPoints += q.getPoints();
                correctCount++;
            }

            feedbackList.add(Dto.AttemptResultResponse.AnswerFeedback.builder()
                    .questionId(q.getId())
                    .questionText(q.getText())
                    .userAnswer(userAnswer)
                    .correctAnswer(q.getCorrectAnswer())
                    .correct(correct)
                    .explanation(q.getExplanation())
                    .pointsEarned(pointsForQ)
                    .build());
        }

        double percentage = questions.isEmpty() ? 0 :
                Math.round((double) correctCount / questions.size() * 1000.0) / 10.0;
        boolean passed = percentage >= quiz.getPassingScore();

        // Bonus points for speed
        int bonusPoints = 0;
        if (passed && request.getTimeTakenSeconds() > 0 && quiz.getTimeLimitSeconds() > 0) {
            double timeRatio = (double) request.getTimeTakenSeconds() / quiz.getTimeLimitSeconds();
            if (timeRatio < 0.5) bonusPoints = earnedPoints / 4;
            else if (timeRatio < 0.75) bonusPoints = earnedPoints / 8;
        }
        int totalEarned = earnedPoints + bonusPoints;

        QuizAttempt attempt = QuizAttempt.builder()
                .user(user)
                .quiz(quiz)
                .score(earnedPoints)
                .totalQuestions(questions.size())
                .correctAnswers(correctCount)
                .percentage(percentage)
                .passed(passed)
                .timeTakenSeconds(request.getTimeTakenSeconds())
                .pointsEarned(totalEarned)
                .answers(answers)
                .completedAt(LocalDateTime.now())
                .build();

        attemptRepository.save(attempt);

        // Update user stats
        user.setTotalPoints(user.getTotalPoints() + totalEarned);
        user.setQuizzesCompleted(user.getQuizzesCompleted() + 1);
        user.setLastActive(LocalDateTime.now());
        if (passed) {
            user.setStreak(user.getStreak() + 1);
        } else {
            user.setStreak(0);
        }
        userRepository.save(user);

        // Update quiz stats
        quiz.setTotalAttempts(quiz.getTotalAttempts() + 1);
        List<QuizAttempt> allAttempts = attemptRepository.findByQuizId(quiz.getId());
        double avgScore = allAttempts.stream().mapToDouble(QuizAttempt::getPercentage).average().orElse(0);
        quiz.setAverageScore(Math.round(avgScore * 10.0) / 10.0);
        quizRepository.save(quiz);

        return Dto.AttemptResultResponse.builder()
                .attemptId(attempt.getId())
                .score(earnedPoints)
                .totalQuestions(questions.size())
                .correctAnswers(correctCount)
                .percentage(percentage)
                .passed(passed)
                .timeTakenSeconds(request.getTimeTakenSeconds())
                .pointsEarned(totalEarned)
                .feedback(feedbackList)
                .completedAt(attempt.getCompletedAt())
                .build();
    }

    public List<Dto.AttemptResultResponse> getUserAttempts(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return attemptRepository.findByUserIdOrderByCompletedAtDesc(user.getId())
                .stream()
                .map(a -> Dto.AttemptResultResponse.builder()
                        .attemptId(a.getId())
                        .score(a.getScore())
                        .totalQuestions(a.getTotalQuestions())
                        .correctAnswers(a.getCorrectAnswers())
                        .percentage(a.getPercentage())
                        .passed(a.isPassed())
                        .timeTakenSeconds(a.getTimeTakenSeconds())
                        .pointsEarned(a.getPointsEarned())
                        .feedback(List.of())
                        .completedAt(a.getCompletedAt())
                        .build())
                .collect(Collectors.toList());
    }
}
