package com.finance.finance_manager.controller;

import com.finance.finance_manager.dto.RegisterRequest;
import com.finance.finance_manager.dto.UserResponse;
import com.finance.finance_manager.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public UserResponse registerUser(
            @RequestBody @Valid RegisterRequest registerRequest) {
        return authService.registerUser(registerRequest);
    }
}
