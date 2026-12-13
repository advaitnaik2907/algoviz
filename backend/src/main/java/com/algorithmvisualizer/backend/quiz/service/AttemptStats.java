package com.algorithmvisualizer.backend.quiz.service;

import java.util.List;

import com.algorithmvisualizer.backend.quiz.entity.QuizAttempt;

/**
 * Shared calculations for quiz attempt progress and score averages.
 */
public final class AttemptStats {

    private AttemptStats() {
    }

    public static double overallProgress(long completedAlgorithms, int totalAlgorithms) {
        if (totalAlgorithms <= 0) {
            return 0.0;
        }
        return ((double) completedAlgorithms / totalAlgorithms) * 100.0;
    }

    public static double averagePercentage(List<QuizAttempt> attempts) {
        if (attempts == null || attempts.isEmpty()) {
            return 0.0;
        }
        double totalScore = 0.0;
        for (QuizAttempt attempt : attempts) {
            totalScore += attempt.getPercentage();
        }
        return totalScore / attempts.size();
    }
}
