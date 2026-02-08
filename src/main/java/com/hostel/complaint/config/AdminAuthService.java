package com.hostel.complaint.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.util.Set;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Simple in-memory admin auth: password check and token storage.
 * Only admins with the correct password get a token; GET/PATCH complaints require the token.
 */
@Component
public class AdminAuthService {

    @Value("${app.admin.password}")
    private String adminPassword;

    private final Set<String> validTokens = ConcurrentHashMap.newKeySet();

    public boolean checkPassword(String password) {
        return adminPassword != null && adminPassword.equals(password);
    }

    public String createToken() {
        String token = UUID.randomUUID().toString();
        validTokens.add(token);
        return token;
    }

    public boolean isValidToken(String token) {
        return token != null && validTokens.contains(token);
    }

    public void removeToken(String token) {
        validTokens.remove(token);
    }
}
