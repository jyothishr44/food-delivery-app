package com.jyothish.OnlineFoodOrderingSystem.controller;

import com.jyothish.OnlineFoodOrderingSystem.entities.User;
import com.jyothish.OnlineFoodOrderingSystem.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping("/all")
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    @DeleteMapping("/delete/{id}")
    public String deleteUser(@PathVariable Long id) {
      return userService.deleteUser(id);
    }

    @PutMapping("/activate/{id}")
    public String activateUser(@PathVariable Long id) {
        return userService.activateUser(id);
    }

    @PutMapping("/deactivate/{id}")
    public String deactivateUser(@PathVariable Long id) {
        return userService.deactivateUser(id);
    }
}
