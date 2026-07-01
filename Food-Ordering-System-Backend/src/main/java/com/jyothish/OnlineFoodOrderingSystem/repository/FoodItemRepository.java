package com.jyothish.OnlineFoodOrderingSystem.repository;

import com.jyothish.OnlineFoodOrderingSystem.entities.FoodItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FoodItemRepository extends JpaRepository<FoodItem, Long> {

    List<FoodItem> findByCategory(String category);

    List<FoodItem> findByRestaurantRestaurantId(Long restaurantId);
}
