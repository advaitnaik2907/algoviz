package com.algorithmvisualizer.backend;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.algorithmvisualizer.backend.controller.SignupRequest;
import com.algorithmvisualizer.backend.entity.User;
import com.algorithmvisualizer.backend.exception.DuplicateEmailException;
import com.algorithmvisualizer.backend.repository.UserRepository;
import com.algorithmvisualizer.backend.service.UserService;

class UserServiceTest {

    private UserRepository userRepository;
    private PasswordEncoder passwordEncoder;
    private UserService userService;

    @BeforeEach
    void setUp() {
        userRepository = mock(UserRepository.class);
        passwordEncoder = new BCryptPasswordEncoder();
        userService = new UserService(userRepository, passwordEncoder);
    }

    @Test
    void signupNormalizesEmailAndHashesPassword() {
        SignupRequest request = new SignupRequest("  Alice  ", " Alice@Example.COM ", "secret123");
        when(userRepository.existsByEmail("alice@example.com")).thenReturn(false);
        when(userRepository.save(any(User.class))).thenAnswer(inv -> inv.getArgument(0));

        User saved = userService.signup(request);

        assertEquals("Alice", saved.getName());
        assertEquals("alice@example.com", saved.getEmail());
        assertTrue(passwordEncoder.matches("secret123", saved.getPassword()));
        verify(userRepository).save(any(User.class));
    }

    @Test
    void signupRejectsDuplicateEmail() {
        SignupRequest request = new SignupRequest("Alice", "alice@example.com", "secret123");
        when(userRepository.existsByEmail("alice@example.com")).thenReturn(true);

        assertThrows(DuplicateEmailException.class, () -> userService.signup(request));
    }

    @Test
    void signupRejectsInvalidInputs() {
        assertThrows(IllegalArgumentException.class,
                () -> userService.signup(new SignupRequest("", "a@b.com", "secret123")));
        assertThrows(IllegalArgumentException.class,
                () -> userService.signup(new SignupRequest("Alice", "not-an-email", "secret123")));
        assertThrows(IllegalArgumentException.class,
                () -> userService.signup(new SignupRequest("Alice", "a@b.com", "123")));
    }

    @Test
    void checkPasswordHandlesNullSafely() {
        String encoded = passwordEncoder.encode("secret123");
        assertTrue(userService.checkPassword("secret123", encoded));
        assertFalse(userService.checkPassword(null, encoded));
        assertFalse(userService.checkPassword("secret123", null));
    }
}
