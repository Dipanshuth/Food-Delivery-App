package com.fooddelivery.backend.repository;

import com.fooddelivery.backend.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, String> {
    List<Order> findByCustomerIdOrderByOrderTimeDesc(String customerId);
    List<Order> findByRestaurantIdOrderByOrderTimeDesc(String restaurantId);
}
