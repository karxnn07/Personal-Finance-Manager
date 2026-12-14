package com.finance.finance_manager.service;

import com.finance.finance_manager.dto.RegisterRequest;
import com.finance.finance_manager.dto.UserResponse;
import com.finance.finance_manager.entity.User;
import com.finance.finance_manager.exception.EmailAlreadyExistsException;
import com.finance.finance_manager.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    //Receive registration details
    public UserResponse registerUser(RegisterRequest registerRequest) {

        //Check email uniqueness
        if (userRepository.existsByEmail(registerRequest.getEmail())) {
            throw new EmailAlreadyExistsException("Email already registered!");
        }

        //Hash password using bcrypt
        String hashedPassword =
                passwordEncoder.encode(registerRequest.getPassword());

        //Create user entity
        User user = new User();

        //Save the entity in MySQL
        user.setName(registerRequest.getName());
        user.setEmail(registerRequest.getEmail());
        user.setPasswordHash(hashedPassword);

        User savedUser = userRepository.save(user);

        //Convert the saved entity into UserResponse
        UserResponse response = new UserResponse();
        response.setId(savedUser.getId());
        response.setName(savedUser.getName());
        response.setEmail(savedUser.getEmail());

        //Return the Response
        return response;
    }
}
