package com.jyothish.OnlineFoodOrderingSystem.repository;

import com.jyothish.OnlineFoodOrderingSystem.entities.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CartItemRepository extends JpaRepository<CartItem, Long> {

    List<CartItem> findByCartCartId(Long cartId);
}
