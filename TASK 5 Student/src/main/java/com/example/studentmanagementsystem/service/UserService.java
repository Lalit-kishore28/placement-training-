package com.example.studentmanagementsystem.service;

import com.example.studentmanagementsystem.model.User;
import com.example.studentmanagementsystem.repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private BCryptPasswordEncoder encoder;

    // Register a new user with BCrypt hashed password
    public String addUser(User user) {
        User existingUser = userRepo.findByUsername(user.getUsername());
        if (existingUser != null) {
            return "Username already exists. Please choose a different username.";
        }
        user.setPassword(encoder.encode(user.getPassword()));
        userRepo.save(user);
        return "User registered successfully!";
    }

    // Authenticate user credentials and return JWT token
    public String verifyUser(User user) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            user.getUsername(), user.getPassword()
                    )
            );

            if (authentication.isAuthenticated()) {
                return jwtService.getToken(user.getUsername());
            } else {
                return "Login failed: Invalid credentials";
            }
        } catch (org.springframework.security.core.AuthenticationException e) {
            return "Login failed: Invalid credentials";
        }
    }
}
