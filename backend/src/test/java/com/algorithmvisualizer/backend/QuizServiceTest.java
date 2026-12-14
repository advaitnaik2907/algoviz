package com.algorithmvisualizer.backend;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

import com.algorithmvisualizer.backend.entity.User;
import com.algorithmvisualizer.backend.exception.ResourceNotFoundException;
import com.algorithmvisualizer.backend.quiz.dto.QuizLibraryResponse;
import com.algorithmvisualizer.backend.quiz.dto.QuizResultResponse;
import com.algorithmvisualizer.backend.quiz.dto.QuizSubmitRequest;
import com.algorithmvisualizer.backend.quiz.entity.Question;
import com.algorithmvisualizer.backend.quiz.entity.Quiz;
import com.algorithmvisualizer.backend.quiz.entity.QuizAttempt;
import com.algorithmvisualizer.backend.quiz.repository.QuestionRepository;
import com.algorithmvisualizer.backend.quiz.repository.QuizAttemptRepository;
import com.algorithmvisualizer.backend.quiz.repository.QuizRepository;
import com.algorithmvisualizer.backend.quiz.service.QuizService;

class QuizServiceTest {

    private QuizRepository quizRepository;
    private QuestionRepository questionRepository;
    private QuizAttemptRepository quizAttemptRepository;
    private QuizService quizService;

    @BeforeEach
    void setUp() {
        quizRepository = mock(QuizRepository.class);
        questionRepository = mock(QuestionRepository.class);
        quizAttemptRepository = mock(QuizAttemptRepository.class);
        quizService = new QuizService(quizRepository, questionRepository, quizAttemptRepository);
    }

    @Test
    void getQuizByAlgorithmThrowsNotFoundWhenMissing() {
        when(quizRepository.findByAlgorithm("unknown")).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> quizService.getQuizByAlgorithm("unknown"));
    }

    @Test
    void submitQuizScoresAnswersAndHandlesNullMap() {
        Quiz quiz = new Quiz("bubble-sort", "Bubble Sort Quiz");
        ReflectionTestUtils.setField(quiz, "id", 1L);

        Question q1 = new Question(quiz, "Q1", "A", "B", "C", "D", "A");
        ReflectionTestUtils.setField(q1, "id", 10L);
        Question q2 = new Question(quiz, "Q2", "A", "B", "C", "D", "C");
        ReflectionTestUtils.setField(q2, "id", 11L);

        User user = new User("Alice", "alice@example.com", "hash");
        user.setId(5L);

        when(quizRepository.findById(1L)).thenReturn(Optional.of(quiz));
        when(questionRepository.findByQuizId(1L)).thenReturn(List.of(q1, q2));
        when(quizAttemptRepository.save(any(QuizAttempt.class))).thenAnswer(inv -> inv.getArgument(0));

        QuizSubmitRequest request = new QuizSubmitRequest();
        request.setAnswers(Map.of(10L, " a ", 11L, "D"));

        QuizResultResponse result = quizService.submitQuiz(1L, request, user);
        assertEquals(1, result.getScore());
        assertEquals(2, result.getTotalQuestions());
        assertEquals(50.0, result.getPercentage(), 0.001);
        assertEquals(2, result.getBreakdown().size());
        assertTrue(result.getBreakdown().get(0).isCorrect());
        assertEquals("A", result.getBreakdown().get(0).getCorrectAnswer());
        assertEquals("C", result.getBreakdown().get(1).getCorrectAnswer());
        assertEquals("D", result.getBreakdown().get(1).getSelectedAnswer());

        QuizResultResponse emptyResult = quizService.submitQuiz(1L, new QuizSubmitRequest(), user);
        assertEquals(0, emptyResult.getScore());
        assertEquals(0.0, emptyResult.getPercentage(), 0.001);
        verify(quizAttemptRepository, org.mockito.Mockito.times(2)).save(any(QuizAttempt.class));
    }

    @Test
    void getQuizLibraryAggregatesCountsAndBestScore() {
        Quiz quiz = new Quiz("bubble-sort", "Bubble Sort Quiz");
        ReflectionTestUtils.setField(quiz, "id", 1L);

        User user = new User("Alice", "alice@example.com", "hash");
        user.setId(5L);

        QuizAttempt attempt1 = new QuizAttempt(user, quiz, 6, 10, 60.0, LocalDateTime.now().minusDays(1));
        QuizAttempt attempt2 = new QuizAttempt(user, quiz, 9, 10, 90.0, LocalDateTime.now());

        when(quizRepository.findAll()).thenReturn(List.of(quiz));
        when(quizAttemptRepository.findByUserId(5L)).thenReturn(List.of(attempt1, attempt2));
        when(questionRepository.countQuestionsByQuizId()).thenReturn(List.<Object[]>of(new Object[]{1L, 10L}));

        List<QuizLibraryResponse> library = quizService.getQuizLibrary(user);

        assertEquals(1, library.size());
        QuizLibraryResponse item = library.get(0);
        assertEquals(10, item.getTotalQuestions());
        assertTrue(item.isCompleted());
        assertEquals(2, item.getAttemptCount());
        assertEquals(9, item.getBestScore());
        assertEquals(90.0, item.getBestPercentage(), 0.001);
    }
}
