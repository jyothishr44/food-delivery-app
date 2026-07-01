package com.jyothish.OnlineFoodOrderingSystem.service;

import com.jyothish.OnlineFoodOrderingSystem.DTO.LoginRequest;
import com.jyothish.OnlineFoodOrderingSystem.entities.Role;
import com.jyothish.OnlineFoodOrderingSystem.entities.User;
import com.jyothish.OnlineFoodOrderingSystem.repository.OrderRepository;
import com.jyothish.OnlineFoodOrderingSystem.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final OrderRepository orderRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public User registerUser(User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));

        if (user.getRole() == null) {
            user.setRole(Role.USER);
        }
        return userRepository.save(user);
    }

    public String login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found.!"));

        if (!user.isActive()) {
            throw new RuntimeException(
                    "Your account has been deactivated! Contact admin."
            );
        }

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new RuntimeException("Invalid credentials");
        }

        return jwtService.generateToken(
                user.getEmail(),
                user.getRole()
        );
    }

    public List<User> getAllUsers(){
        return userRepository.findAll();
    }

    public String deleteUser(Long id){
       if(userRepository.existsById(id)){
           orderRepository.deleteByUserUserId(id);
           userRepository.deleteById(id);

           return "User with id "+id+" is deleted successfully..";
       }
        return "User with id "+id+" not found!";
    }

    public String activateUser(Long id)
    {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setActive(true);
        userRepository.save(user);

        return "User activated successfully";
    }

    public String deactivateUser(Long id)
    {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setActive(false);
        userRepository.save(user);

        return "User deactivated successfully";
    }
}
