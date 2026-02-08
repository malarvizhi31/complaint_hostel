package com.hostel.complaint.config;

import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;

/**
 * Protects admin-only API: GET all complaints and PATCH status.
 * Requires header "Admin-Token" with a valid token. POST (submit complaint) is not protected.
 */
@Component
@Order(1)
public class AdminAuthFilter extends org.springframework.web.filter.OncePerRequestFilter {

    private final AdminAuthService adminAuthService;

    public AdminAuthFilter(AdminAuthService adminAuthService) {
        this.adminAuthService = adminAuthService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {
        String path = request.getRequestURI();
        String method = request.getMethod();

        // Protect: GET /api/complaints and PATCH /api/complaints/.../status
        boolean isGetComplaints = "GET".equals(method) && path.equals("/api/complaints");
        boolean isPatchStatus = "PATCH".equals(method) && path.matches("/api/complaints/[^/]+/status");

        if (isGetComplaints || isPatchStatus) {
            String token = request.getHeader("Admin-Token");
            if (token == null || !adminAuthService.isValidToken(token)) {
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                response.setContentType("application/json");
                response.getWriter().write("{\"error\":\"Admin access required\"}");
                return;
            }
        }

        filterChain.doFilter(request, response);
    }
}
