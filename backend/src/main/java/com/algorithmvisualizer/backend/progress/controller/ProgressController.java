package com.algorithmvisualizer.backend.progress.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.algorithmvisualizer.backend.entity.User;
import com.algorithmvisualizer.backend.progress.dto.ProgressResponse;
import com.algorithmvisualizer.backend.progress.service.ProgressService;
import com.algorithmvisualizer.backend.service.UserService;

@RestController
@RequestMapping("/api/progress")
public class ProgressController {

    private final ProgressService progressService;
    private final UserService userService;

    public ProgressController(
            ProgressService progressService,
            UserService userService) {

        this.progressService = progressService;
        this.userService = userService;
    }

    @GetMapping
    public ResponseEntity<ProgressResponse> getProgress(
            Authentication authentication) {

        User user = userService.getRequiredUserByEmail(authentication.getName());

        ProgressResponse progress =
                progressService.getUserProgress(user);

        return ResponseEntity.ok(progress);
    }
}