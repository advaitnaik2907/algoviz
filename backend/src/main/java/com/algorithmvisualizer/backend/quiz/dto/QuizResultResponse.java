package com.algorithmvisualizer.backend.quiz.dto;

import java.util.List;

public class QuizResultResponse {

    private int score;
    private int totalQuestions;
    private double percentage;
    private List<QuestionReviewResponse> breakdown;

    public QuizResultResponse() {
    }

    public QuizResultResponse(
            int score,
            int totalQuestions,
            double percentage) {
        this(score, totalQuestions, percentage, List.of());
    }

    public QuizResultResponse(
            int score,
            int totalQuestions,
            double percentage,
            List<QuestionReviewResponse> breakdown) {

        this.score = score;
        this.totalQuestions = totalQuestions;
        this.percentage = percentage;
        this.breakdown = breakdown == null ? List.of() : breakdown;
    }

    public int getScore() {
        return score;
    }

    public int getTotalQuestions() {
        return totalQuestions;
    }

    public double getPercentage() {
        return percentage;
    }

    public List<QuestionReviewResponse> getBreakdown() {
        return breakdown;
    }
}
