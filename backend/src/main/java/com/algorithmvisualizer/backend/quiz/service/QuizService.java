package com.algorithmvisualizer.backend.quiz.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.algorithmvisualizer.backend.entity.User;
import com.algorithmvisualizer.backend.exception.ResourceNotFoundException;
import com.algorithmvisualizer.backend.quiz.dto.QuestionResponse;
import com.algorithmvisualizer.backend.quiz.dto.QuestionReviewResponse;
import com.algorithmvisualizer.backend.quiz.dto.QuizAttemptResponse;
import com.algorithmvisualizer.backend.quiz.dto.QuizLibraryResponse;
import com.algorithmvisualizer.backend.quiz.dto.QuizResponse;
import com.algorithmvisualizer.backend.quiz.dto.QuizResultResponse;
import com.algorithmvisualizer.backend.quiz.dto.QuizSubmitRequest;
import com.algorithmvisualizer.backend.quiz.entity.Question;
import com.algorithmvisualizer.backend.quiz.entity.Quiz;
import com.algorithmvisualizer.backend.quiz.entity.QuizAttempt;
import com.algorithmvisualizer.backend.quiz.repository.QuestionRepository;
import com.algorithmvisualizer.backend.quiz.repository.QuizAttemptRepository;
import com.algorithmvisualizer.backend.quiz.repository.QuizRepository;

@Service
public class QuizService {

    private final QuizRepository quizRepository;
    private final QuestionRepository questionRepository;
    private final QuizAttemptRepository quizAttemptRepository;

    public QuizService(
            QuizRepository quizRepository,
            QuestionRepository questionRepository,
            QuizAttemptRepository quizAttemptRepository) {

        this.quizRepository = quizRepository;
        this.questionRepository = questionRepository;
        this.quizAttemptRepository = quizAttemptRepository;
    }

    public QuizResponse getQuizByAlgorithm(String algorithm) {

        Quiz quiz = quizRepository.findByAlgorithm(algorithm)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Quiz not found for algorithm: " + algorithm));

        List<Question> questions =
                questionRepository.findByQuizId(quiz.getId());

        List<QuestionResponse> questionResponses =
                questions.stream()
                        .map(question -> new QuestionResponse(
                                question.getId(),
                                question.getQuestion(),
                                question.getOptionA(),
                                question.getOptionB(),
                                question.getOptionC(),
                                question.getOptionD()))
                        .collect(Collectors.toList());

        return new QuizResponse(
                quiz.getId(),
                quiz.getAlgorithm(),
                quiz.getTitle(),
                questionResponses);
    }

    public List<QuizLibraryResponse> getQuizLibrary(User user) {

        List<Quiz> quizzes = quizRepository.findAll();

        List<QuizAttempt> attempts =
                quizAttemptRepository.findByUserId(user.getId());

        Map<Long, List<QuizAttempt>> attemptsByQuiz = attempts.stream()
                .collect(Collectors.groupingBy(
                        attempt -> attempt.getQuiz().getId()));

        Map<Long, Integer> questionCountsByQuiz = new HashMap<>();
        for (Object[] row : questionRepository.countQuestionsByQuizId()) {
            Long quizId = ((Number) row[0]).longValue();
            int count = ((Number) row[1]).intValue();
            questionCountsByQuiz.put(quizId, count);
        }

        return quizzes.stream()
                .map(quiz -> {

                    int totalQuestions =
                            questionCountsByQuiz.getOrDefault(quiz.getId(), 0);

                    List<QuizAttempt> quizAttempts =
                            attemptsByQuiz.getOrDefault(quiz.getId(), List.of());

                    boolean completed = !quizAttempts.isEmpty();
                    int attemptCount = quizAttempts.size();

                    int bestScore = 0;
                    double bestPercentage = 0;

                    if (!quizAttempts.isEmpty()) {

                        QuizAttempt bestAttempt =
                                quizAttempts.stream()
                                        .max(Comparator.comparingDouble(
                                                QuizAttempt::getPercentage))
                                        .orElse(null);

                        if (bestAttempt != null) {
                            bestScore = bestAttempt.getScore();
                            bestPercentage = bestAttempt.getPercentage();
                        }
                    }

                    return new QuizLibraryResponse(
                            quiz.getId(),
                            quiz.getAlgorithm(),
                            quiz.getTitle(),
                            totalQuestions,
                            completed,
                            attemptCount,
                            bestScore,
                            bestPercentage);
                })
                .collect(Collectors.toList());
    }

    public QuizResultResponse submitQuiz(
            Long quizId,
            QuizSubmitRequest request,
            User user) {

        Quiz quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new ResourceNotFoundException("Quiz not found"));

        List<Question> questions =
                questionRepository.findByQuizId(quizId);

        Map<Long, String> answers =
                request != null && request.getAnswers() != null
                        ? request.getAnswers()
                        : Map.of();

        int score = 0;
        List<QuestionReviewResponse> breakdown = new ArrayList<>();

        for (Question question : questions) {

            String rawSelected = answers.get(question.getId());
            String normalizedSelected = rawSelected == null
                    ? ""
                    : rawSelected.trim().toUpperCase(Locale.ROOT);
            String normalizedCorrect = question.getCorrectAnswer() == null
                    ? ""
                    : question.getCorrectAnswer().trim().toUpperCase(Locale.ROOT);

            boolean isCorrect = !normalizedSelected.isEmpty()
                    && normalizedSelected.equals(normalizedCorrect);

            if (isCorrect) {
                score++;
            }

            breakdown.add(new QuestionReviewResponse(
                    question.getId(),
                    question.getQuestion(),
                    normalizedSelected,
                    normalizedCorrect,
                    resolveOptionText(question, normalizedSelected),
                    resolveOptionText(question, normalizedCorrect),
                    isCorrect));
        }

        int totalQuestions = questions.size();

        double percentage =
                totalQuestions == 0
                        ? 0
                        : ((double) score / totalQuestions) * 100;

        QuizAttempt attempt =
                new QuizAttempt(
                        user,
                        quiz,
                        score,
                        totalQuestions,
                        percentage,
                        LocalDateTime.now());

        quizAttemptRepository.save(attempt);

        return new QuizResultResponse(
                score,
                totalQuestions,
                percentage,
                breakdown);
    }

    private String resolveOptionText(Question question, String optionLetter) {
        return switch (optionLetter) {
            case "A" -> question.getOptionA();
            case "B" -> question.getOptionB();
            case "C" -> question.getOptionC();
            case "D" -> question.getOptionD();
            default -> "";
        };
    }

    public List<QuizAttemptResponse> getUserAttemptHistory(
            User user) {

        List<QuizAttempt> attempts =
                quizAttemptRepository.findByUserIdOrderByCompletedAtDesc(
                        user.getId());

        return attempts.stream()
                .map(attempt -> new QuizAttemptResponse(
                        attempt.getId(),
                        attempt.getQuiz().getId(),
                        attempt.getQuiz().getAlgorithm(),
                        attempt.getQuiz().getTitle(),
                        attempt.getScore(),
                        attempt.getTotalQuestions(),
                        attempt.getPercentage(),
                        attempt.getCompletedAt()))
                .collect(Collectors.toList());
    }
}