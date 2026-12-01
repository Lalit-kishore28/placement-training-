package com.example.studentmanagementsystem.controller;

import com.example.studentmanagementsystem.model.User;
import com.example.studentmanagementsystem.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class UserController {

    @Autowired
    private UserService userService;

    // Register a new user
    @PostMapping("/register")
    public String register(@RequestBody User user) {
        return userService.addUser(user);
    }

    // User login to authenticate and get JWT token
    @PostMapping("/login")
    public String login(@RequestBody User user) {
        return userService.verifyUser(user);
    }
}
