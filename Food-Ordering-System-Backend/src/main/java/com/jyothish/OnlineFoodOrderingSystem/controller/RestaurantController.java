package com.jyothish.OnlineFoodOrderingSystem.controller;

import com.jyothish.OnlineFoodOrderingSystem.entities.Restaurant;
import com.jyothish.OnlineFoodOrderingSystem.service.RestaurantService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/restaurants")
@RequiredArgsConstructor
public class RestaurantController {

    private final RestaurantService restaurantService;

    @PostMapping("/add")
    public ResponseEntity<Restaurant> addRestaurant(
            @RequestBody Restaurant restaurant) {

        return ResponseEntity.ok(
                restaurantService.addRestaurant(restaurant)
        );
    }

    @GetMapping("/all")
    public ResponseEntity<List<Restaurant>> getAllRestaurants() {
        return ResponseEntity.ok(
                restaurantService.getAllRestaurants()
        );
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteRestaurant(
            @PathVariable Long id) {

      return restaurantService.deleteRestaurant(id);
    }

    @PutMapping("/update/{id}")
    public Restaurant updateRestaurant(
            @PathVariable Long id,
            @RequestBody Restaurant restaurant){

        return restaurantService.updateRestaurant(id,restaurant);
    }
    @PutMapping("/deactivate/{id}")
    public String deactivateRestaurant(@PathVariable Long id){
        return restaurantService.deactivateRestaurant(id);
    }

    @PutMapping("/activate/{id}")
    public String activateRestaurant(@PathVariable Long id){
        return restaurantService.activateRestaurant(id);
    }
}
