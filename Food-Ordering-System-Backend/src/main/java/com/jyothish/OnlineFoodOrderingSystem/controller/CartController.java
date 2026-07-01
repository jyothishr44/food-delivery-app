package com.jyothish.OnlineFoodOrderingSystem.controller;

import com.jyothish.OnlineFoodOrderingSystem.entities.CartItem;
import com.jyothish.OnlineFoodOrderingSystem.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @PostMapping("/add")
    public ResponseEntity<CartItem> addToCart(
            @RequestParam Long userId,
            @RequestParam Long foodId,
            @RequestParam int quantity) {

        return ResponseEntity.ok(
                cartService.addToCart(userId, foodId, quantity)
        );
    }

    @GetMapping("/{userId}")
    public ResponseEntity<List<CartItem>> getCartItems(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                cartService.getCartItems(userId)
        );
    }
}
