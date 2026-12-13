package com.algorithmvisualizer.backend.security;

import java.nio.charset.StandardCharsets;
import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

@Service
public class JwtService {

    private final SecretKey key;

    private final long expirationTime;

    public JwtService(
            @Value("${app.jwt.secret}") String secret,
            @Value("${app.jwt.expiration-ms}") long expirationTime) {

        if (secret == null
                || secret.getBytes(StandardCharsets.UTF_8).length < 32) {

            throw new IllegalStateException(
                    "JWT_SECRET is missing or too short. "
                            + "Set the JWT_SECRET environment variable "
                            + "(or add it to backend/.env) "
                            + "with at least 32 characters.");
        }

        this.key = Keys.hmacShaKeyFor(
                secret.getBytes(StandardCharsets.UTF_8));

        this.expirationTime = expirationTime;
    }

    public String generateToken(String email) {

        return Jwts.builder()
                .subject(email)
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + expirationTime))
                .signWith(key)
                .compact();
    }

    public String extractEmail(String token) {
        return getClaims(token).getSubject();
    }

    /**
     * Parses and verifies a JWT signature once so callers can inspect claims without re-parsing.
     */
    public Claims parseClaims(String token) {
        return getClaims(token);
    }

    public boolean isTokenValid(String token, String email) {
        Claims claims = getClaims(token);
        return isClaimsValid(claims, email);
    }

    public boolean isClaimsValid(Claims claims, String email) {
        String extractedEmail = claims.getSubject();
        Date expiration = claims.getExpiration();
        return extractedEmail != null
                && extractedEmail.equals(email)
                && (expiration == null || !expiration.before(new Date()));
    }

    private Claims getClaims(String token) {

        return Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }
}