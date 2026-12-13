package com.algorithmvisualizer.backend.quiz.repository;

import com.algorithmvisualizer.backend.quiz.entity.Question;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface QuestionRepository extends JpaRepository<Question, Long> {

    List<Question> findByQuizId(Long quizId);

    @Query("SELECT q.quiz.id, COUNT(q) FROM Question q GROUP BY q.quiz.id")
    List<Object[]> countQuestionsByQuizId();
}

