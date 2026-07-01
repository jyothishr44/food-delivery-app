package com.jyothish.OnlineFoodOrderingSystem.controller;

import com.jyothish.OnlineFoodOrderingSystem.entities.FoodItem;
import com.jyothish.OnlineFoodOrderingSystem.service.FoodItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/foods")
@RequiredArgsConstructor
public class FoodItemController {

    private final FoodItemService foodItemService;

    @PostMapping("/add/{restaurantId}")
    public ResponseEntity<FoodItem> addFood(
            @PathVariable Long restaurantId,
            @RequestBody FoodItem foodItem) {

        return ResponseEntity.ok(
                foodItemService.addFood(restaurantId, foodItem)
        );
    }

    @GetMapping("/all")
    public ResponseEntity<List<FoodItem>> getAllFoods() {
        return ResponseEntity.ok(
                foodItemService.getAllFoodItems()
        );
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<List<FoodItem>> getByCategory(
            @PathVariable String category) {

        return ResponseEntity.ok(
                foodItemService.getByCategory(category)
        );
    }
}
