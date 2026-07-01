package com.jyothish.OnlineFoodOrderingSystem.service;

import com.jyothish.OnlineFoodOrderingSystem.entities.FoodItem;
import com.jyothish.OnlineFoodOrderingSystem.entities.Restaurant;
import com.jyothish.OnlineFoodOrderingSystem.repository.FoodItemRepository;
import com.jyothish.OnlineFoodOrderingSystem.repository.RestaurantRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FoodItemService {

    private final FoodItemRepository foodItemRepository;
    private final RestaurantRepository restaurantRepository;

    public FoodItem addFood(Long restaurantId, FoodItem foodItem) {

        Restaurant restaurant = restaurantRepository.findById(restaurantId)
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));

        foodItem.setRestaurant(restaurant);

        return foodItemRepository.save(foodItem);
    }

    public List<FoodItem> getAllFoodItems() {
        return foodItemRepository.findAll();
    }

    public List<FoodItem> getByCategory(String category) {
        return foodItemRepository.findByCategory(category);
    }
}
