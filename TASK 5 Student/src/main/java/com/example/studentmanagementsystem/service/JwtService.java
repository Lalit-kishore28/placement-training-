package com.example.studentmanagementsystem.service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Service
public class JwtService {

    // 256-bit Base64-encoded secret key used for signing and verifying JWT tokens
    private String key = "rEs1lgD1TpxSorVthopuoDVw5iAmRXNwHxO3MWtbdS2=";

    // Generate JWT token with username as subject and 1 hour expiration
    public String getToken(String username) {
        Map<String, Object> claims = new HashMap<>();

        return Jwts.builder()
                .claims()
                .add(claims)
                .subject(username)
                .issuedAt(new Date(System.currentTimeMillis()))
                .expiration(new Date(System.currentTimeMillis() + 60 * 60 * 1000)) // 1 hour validity
                .and()
                .signWith(getKey())
                .compact();
    }

    // Helper method to convert Base64 secret key into SecretKey object
    private SecretKey getKey() {
        byte[] encodedKey = Decoders.BASE64.decode(key);
        return Keys.hmacShaKeyFor(encodedKey);
    }

    // Extract username from JWT token
    public String extractUsername(String token) {
        return extractClaims(token).getSubject();
    }

    // Alias matching teacher's naming style
    public String extractname(String token) {
        return extractUsername(token);
    }

    // Extract all claims from token and verify signature
    public Claims extractClaims(String token) {
        return Jwts.parser()
                .verifyWith(getKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    // Alias matching teacher's naming style
    public Claims extractclaims(String token) {
        return extractClaims(token);
    }

    // Validate token against user details and expiration
    public boolean validateToken(String token, UserDetails userDetails) {
        String username = extractUsername(token);
        return username.equals(userDetails.getUsername()) && !isTokenExpired(token);
    }

    // Alias matching teacher's naming style
    public boolean validate(String token, UserDetails userDetails) {
        return validateToken(token, userDetails);
    }

    // Check if token has expired
    public boolean isTokenExpired(String token) {
        return extractClaims(token).getExpiration().before(new Date());
    }

    // Alias matching teacher's naming style
    public boolean istokenexpired(String token) {
        return isTokenExpired(token);
    }
}
