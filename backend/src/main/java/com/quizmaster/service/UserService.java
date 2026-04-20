package com.quizmaster.service;

import com.quizmaster.dto.Dto;
import com.quizmaster.model.User;
import com.quizmaster.repository.QuizAttemptRepository;
import com.quizmaster.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final QuizAttemptRepository attemptRepository;

    public Dto.UserStatsResponse getUserStats(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        double avgScore = attemptRepository.findAverageScoreByUserId(user.getId()).orElse(0.0);

        List<Dto.UserStatsResponse.RecentAttempt> recentAttempts =
                attemptRepository.findByUserIdOrderByCompletedAtDesc(user.getId())
                        .stream()
                        .limit(10)
                        .map(a -> Dto.UserStatsResponse.RecentAttempt.builder()
                                .quizTitle(a.getQuiz().getTitle())
                                .percentage(a.getPercentage())
                                .passed(a.isPassed())
                                .pointsEarned(a.getPointsEarned())
                                .completedAt(a.getCompletedAt())
                                .build())
                        .collect(Collectors.toList());

        List<User> leaderboard = userRepository.findTopByOrderByTotalPointsDesc();
        int rank = leaderboard.stream()
                .map(User::getId)
                .collect(Collectors.toList())
                .indexOf(user.getId()) + 1;

        return Dto.UserStatsResponse.builder()
                .id(user.getId())
                .username(user.getUsername())
                .totalPoints(user.getTotalPoints())
                .quizzesCompleted(user.getQuizzesCompleted())
                .streak(user.getStreak())
                .averageScore(Math.round(avgScore * 10.0) / 10.0)
                .rank(rank > 0 ? rank : leaderboard.size() + 1)
                .recentAttempts(recentAttempts)
                .build();
    }

    public List<Dto.LeaderboardEntry> getLeaderboard() {
        List<User> users = userRepository.findTopByOrderByTotalPointsDesc();
        AtomicInteger rank = new AtomicInteger(1);
        return users.stream()
                .limit(50)
                .map(u -> Dto.LeaderboardEntry.builder()
                        .rank(rank.getAndIncrement())
                        .username(u.getUsername())
                        .totalPoints(u.getTotalPoints())
                        .quizzesCompleted(u.getQuizzesCompleted())
                        .streak(u.getStreak())
                        .build())
                .collect(Collectors.toList());
    }
}
