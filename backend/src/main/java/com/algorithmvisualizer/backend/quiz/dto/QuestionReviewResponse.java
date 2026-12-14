package com.algorithmvisualizer.backend.quiz.dto;

/**
 * Per-question feedback returned after submitting a quiz.
 */
public class QuestionReviewResponse {

    private Long questionId;
    private String question;
    private String selectedAnswer;
    private String correctAnswer;
    private String selectedText;
    private String correctText;
    private boolean correct;

    public QuestionReviewResponse() {
    }

    public QuestionReviewResponse(
            Long questionId,
            String question,
            String selectedAnswer,
            String correctAnswer,
            String selectedText,
            String correctText,
            boolean correct) {
        this.questionId = questionId;
        this.question = question;
        this.selectedAnswer = selectedAnswer;
        this.correctAnswer = correctAnswer;
        this.selectedText = selectedText;
        this.correctText = correctText;
        this.correct = correct;
    }

    public Long getQuestionId() {
        return questionId;
    }

    public String getQuestion() {
        return question;
    }

    public String getSelectedAnswer() {
        return selectedAnswer;
    }

    public String getCorrectAnswer() {
        return correctAnswer;
    }

    public String getSelectedText() {
        return selectedText;
    }

    public String getCorrectText() {
        return correctText;
    }

    public boolean isCorrect() {
        return correct;
    }
}
