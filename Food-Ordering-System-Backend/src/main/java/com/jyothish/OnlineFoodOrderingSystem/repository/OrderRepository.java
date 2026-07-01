package com.jyothish.OnlineFoodOrderingSystem.repository;

import com.jyothish.OnlineFoodOrderingSystem.entities.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByUserUserId(Long userId);

    void deleteByUserUserId(Long id);
}
