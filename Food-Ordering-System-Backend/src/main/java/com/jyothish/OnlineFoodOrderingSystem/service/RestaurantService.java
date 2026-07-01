package com.jyothish.OnlineFoodOrderingSystem.service;

import com.jyothish.OnlineFoodOrderingSystem.entities.FoodItem;
import com.jyothish.OnlineFoodOrderingSystem.entities.Restaurant;
import com.jyothish.OnlineFoodOrderingSystem.repository.FoodItemRepository;
import com.jyothish.OnlineFoodOrderingSystem.repository.RestaurantRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RestaurantService {

    private final RestaurantRepository restaurantRepository;
    private FoodItemRepository foodItemRepository;


    public Restaurant addRestaurant(Restaurant restaurant) {
        return restaurantRepository.save(restaurant);
    }

    public List<Restaurant> getAllRestaurants() {
        return restaurantRepository.findAll();
    }

    public ResponseEntity<String> deleteRestaurant(Long id) {
        if(restaurantRepository.existsById(id))
        {
            List<FoodItem> foods = foodItemRepository.findByRestaurantRestaurantId(id);

            foodItemRepository.deleteAll(foods);
            restaurantRepository.deleteById(id);

         return new ResponseEntity<>("Restaurant with id \""+id+"\" is deleted successfully", HttpStatus.FOUND);
        }
        return new ResponseEntity<>("Restaurant with id \""+id+"\" is not found.!", HttpStatus.NOT_FOUND);
    }

    public Restaurant updateRestaurant(Long id, Restaurant updatedRestaurant){

        Restaurant existing = restaurantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));

        existing.setName(updatedRestaurant.getName());
        existing.setLocation(updatedRestaurant.getLocation());
        existing.setImageUrl(updatedRestaurant.getImageUrl());

        return restaurantRepository.save(existing);
    }
    public String activateRestaurant(Long id) {
        Restaurant restaurant = restaurantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));

        restaurant.setActive(true);

        restaurantRepository.save(restaurant);

        return "Restaurant activated successfully";
    }

    public String deactivateRestaurant(Long id) {
        Restaurant restaurant = restaurantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));

        restaurant.setActive(false);

        restaurantRepository.save(restaurant);

        return "Restaurant deactivated successfully";
    }
}
