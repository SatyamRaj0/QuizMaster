package com.quizmaster.service;

import com.quizmaster.dto.Dto;
import com.quizmaster.model.*;
import com.quizmaster.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class QuizService {

    private final QuizRepository quizRepository;
    private final UserRepository userRepository;

    public List<Dto.QuizSummaryResponse> getAllQuizzes() {
        return quizRepository.findByPublishedTrue().stream()
                .map(this::toSummary)
                .collect(Collectors.toList());
    }

    public List<Dto.QuizSummaryResponse> getQuizzesByCategory(Quiz.Category category) {
        return quizRepository.findByCategoryAndPublishedTrue(category).stream()
                .map(this::toSummary)
                .collect(Collectors.toList());
    }

    public List<Dto.QuizSummaryResponse> searchQuizzes(String keyword) {
        return quizRepository.searchByKeyword(keyword).stream()
                .map(this::toSummary)
                .collect(Collectors.toList());
    }

    public Dto.QuizDetailResponse getQuizById(Long id) {
        Quiz quiz = quizRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Quiz not found"));
        return toDetail(quiz);
    }

    @Transactional
    public Dto.QuizSummaryResponse createQuiz(Dto.QuizRequest request, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Quiz quiz = Quiz.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .category(request.getCategory())
                .difficulty(request.getDifficulty())
                .timeLimitSeconds(request.getTimeLimitSeconds() > 0 ? request.getTimeLimitSeconds() : 300)
                .passingScore(request.getPassingScore() > 0 ? request.getPassingScore() : 70)
                .createdBy(user)
                .published(true)
                .build();

        if (request.getQuestions() != null) {
            List<Question> questions = request.getQuestions().stream().map(qReq -> {
                Question q = new Question();
                q.setQuiz(quiz);
                q.setText(qReq.getText());
                q.setType(qReq.getType() != null ? qReq.getType() : Question.QuestionType.MULTIPLE_CHOICE);
                q.setOptions(qReq.getOptions());
                q.setCorrectAnswer(qReq.getCorrectAnswer());
                q.setExplanation(qReq.getExplanation());
                q.setPoints(qReq.getPoints() > 0 ? qReq.getPoints() : 10);
                q.setOrderIndex(qReq.getOrderIndex());
                return q;
            }).collect(Collectors.toList());
            quiz.setQuestions(questions);
        }

        quizRepository.save(quiz);
        return toSummary(quiz);
    }

    @Transactional
    public void deleteQuiz(Long id, String username) {
        Quiz quiz = quizRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Quiz not found"));
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        if (!quiz.getCreatedBy().getId().equals(user.getId()) && user.getRole() != User.Role.ADMIN) {
            throw new RuntimeException("Unauthorized");
        }
        quizRepository.delete(quiz);
    }

    private Dto.QuizSummaryResponse toSummary(Quiz quiz) {
        return Dto.QuizSummaryResponse.builder()
                .id(quiz.getId())
                .title(quiz.getTitle())
                .description(quiz.getDescription())
                .category(quiz.getCategory())
                .difficulty(quiz.getDifficulty())
                .timeLimitSeconds(quiz.getTimeLimitSeconds())
                .passingScore(quiz.getPassingScore())
                .questionCount(quiz.getQuestions() != null ? quiz.getQuestions().size() : 0)
                .totalAttempts(quiz.getTotalAttempts())
                .averageScore(quiz.getAverageScore())
                .createdBy(quiz.getCreatedBy() != null ? quiz.getCreatedBy().getUsername() : "system")
                .createdAt(quiz.getCreatedAt())
                .build();
    }

    private Dto.QuizDetailResponse toDetail(Quiz quiz) {
        List<Dto.QuestionResponse> questions = quiz.getQuestions() == null ? List.of() :
                quiz.getQuestions().stream()
                        .sorted((a, b) -> Integer.compare(a.getOrderIndex(), b.getOrderIndex()))
                        .map(q -> Dto.QuestionResponse.builder()
                                .id(q.getId())
                                .text(q.getText())
                                .type(q.getType())
                                .options(q.getOptions())
                                .explanation(q.getExplanation())
                                .points(q.getPoints())
                                .orderIndex(q.getOrderIndex())
                                .build())
                        .collect(Collectors.toList());

        return Dto.QuizDetailResponse.builder()
                .id(quiz.getId())
                .title(quiz.getTitle())
                .description(quiz.getDescription())
                .category(quiz.getCategory())
                .difficulty(quiz.getDifficulty())
                .timeLimitSeconds(quiz.getTimeLimitSeconds())
                .passingScore(quiz.getPassingScore())
                .totalAttempts(quiz.getTotalAttempts())
                .averageScore(quiz.getAverageScore())
                .createdBy(quiz.getCreatedBy() != null ? quiz.getCreatedBy().getUsername() : "system")
                .questions(questions)
                .createdAt(quiz.getCreatedAt())
                .build();
    }
}
