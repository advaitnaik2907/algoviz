package com.algorithmvisualizer.backend.quiz.repository;

import com.algorithmvisualizer.backend.quiz.entity.QuizAttempt;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QuizAttemptRepository extends JpaRepository<QuizAttempt, Long> {

    List<QuizAttempt> findByUserId(Long userId);

    List<QuizAttempt> findByUserIdOrderByCompletedAtDesc(Long userId);

    List<QuizAttempt> findByQuizId(Long quizId);
}

