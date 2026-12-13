package com.algorithmvisualizer.backend.dashboard.controller;

import com.algorithmvisualizer.backend.dashboard.dto.DashboardResponse;
import com.algorithmvisualizer.backend.dashboard.service.DashboardService;
import com.algorithmvisualizer.backend.entity.User;
import com.algorithmvisualizer.backend.service.UserService;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;
    private final UserService userService;

    public DashboardController(
            DashboardService dashboardService,
            UserService userService) {

        this.dashboardService = dashboardService;
        this.userService = userService;
    }

    @GetMapping
    public DashboardResponse getDashboard(
            Authentication authentication) {

        User user = userService.getRequiredUserByEmail(authentication.getName());
        return dashboardService.getDashboard(user);
    }
}