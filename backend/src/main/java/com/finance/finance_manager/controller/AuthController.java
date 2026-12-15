
package com.finance.finance_manager.controller;

import com.finance.finance_manager.dto.AuthResponse;
import com.finance.finance_manager.dto.LoginRequest;
import com.finance.finance_manager.dto.RegisterRequest;
import com.finance.finance_manager.dto.UserResponse;
import com.finance.finance_manager.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponse registerUser(
            @Valid @RequestBody RegisterRequest registerRequest) {

        return authService.registerUser(registerRequest);
    }

    @PostMapping("/login")
    public AuthResponse loginUser(
            @Valid @RequestBody LoginRequest loginRequest) {

        return authService.loginUser(loginRequest);
    }
}

