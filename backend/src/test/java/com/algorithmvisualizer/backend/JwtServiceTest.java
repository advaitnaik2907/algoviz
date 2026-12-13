package com.algorithmvisualizer.backend;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

import com.algorithmvisualizer.backend.security.JwtService;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;

class JwtServiceTest {

    private static final String SECRET = "this-is-a-test-secret-key-at-least-32-chars";

    @Test
    void rejectsMissingOrShortSecret() {
        assertThrows(IllegalStateException.class, () -> new JwtService("", 60000));
        assertThrows(IllegalStateException.class, () -> new JwtService("too-short", 60000));
    }

    @Test
    void generatesAndValidatesToken() {
        JwtService jwtService = new JwtService(SECRET, 60000);
        String token = jwtService.generateToken("alice@example.com");

        Claims claims = jwtService.parseClaims(token);
        assertEquals("alice@example.com", claims.getSubject());
        assertTrue(jwtService.isClaimsValid(claims, "alice@example.com"));
        assertFalse(jwtService.isClaimsValid(claims, "bob@example.com"));
        assertTrue(jwtService.isTokenValid(token, "alice@example.com"));
    }

    @Test
    void rejectsExpiredToken() {
        JwtService jwtService = new JwtService(SECRET, -1000);
        String token = jwtService.generateToken("alice@example.com");

        assertThrows(ExpiredJwtException.class, () -> jwtService.parseClaims(token));
    }
}
