package com.jyothish.OnlineFoodOrderingSystem.repository;

import com.jyothish.OnlineFoodOrderingSystem.entities.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RestaurantRepository extends JpaRepository<Restaurant, Long> {
}
