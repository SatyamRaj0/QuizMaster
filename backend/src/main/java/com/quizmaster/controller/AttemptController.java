package com.quizmaster.controller;

import com.quizmaster.dto.Dto;
import com.quizmaster.service.AttemptService;
import com.quizmaster.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class AttemptController {

    private final AttemptService attemptService;
    private final UserService userService;

    @PostMapping("/attempts")
    public ResponseEntity<Dto.AttemptResultResponse> submit(
            @Valid @RequestBody Dto.SubmitAttemptRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(attemptService.submitAttempt(request, userDetails.getUsername()));
    }

    @GetMapping("/attempts/my")
    public ResponseEntity<List<Dto.AttemptResultResponse>> myAttempts(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(attemptService.getUserAttempts(userDetails.getUsername()));
    }

    @GetMapping("/users/me")
    public ResponseEntity<Dto.UserStatsResponse> getMyStats(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(userService.getUserStats(userDetails.getUsername()));
    }

    @GetMapping("/leaderboard")
    public ResponseEntity<List<Dto.LeaderboardEntry>> getLeaderboard() {
        return ResponseEntity.ok(userService.getLeaderboard());
    }
}
