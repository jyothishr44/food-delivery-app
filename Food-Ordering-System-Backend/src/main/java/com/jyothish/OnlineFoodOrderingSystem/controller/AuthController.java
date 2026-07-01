package com.jyothish.OnlineFoodOrderingSystem.controller;

import com.jyothish.OnlineFoodOrderingSystem.DTO.LoginRequest;
import com.jyothish.OnlineFoodOrderingSystem.DTO.LoginResponse;
import com.jyothish.OnlineFoodOrderingSystem.entities.User;
import com.jyothish.OnlineFoodOrderingSystem.service.UserService;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserService userService;

    @PostMapping("/register")
    public ResponseEntity<User> registerUser(@RequestBody User user) {
        return ResponseEntity.ok(userService.registerUser(user));
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @RequestBody LoginRequest request) {

        String token = userService.login(request);

        return ResponseEntity.ok(
                new LoginResponse(token)
        );
    }
}
