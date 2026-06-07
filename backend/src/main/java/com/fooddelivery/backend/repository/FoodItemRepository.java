package com.fooddelivery.backend.repository;

import com.fooddelivery.backend.model.FoodItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FoodItemRepository extends JpaRepository<FoodItem, String> {
    List<FoodItem> findByRestaurantId(String restaurantId);
    // Custom fuzzy search logic will be implemented in the Service layer
}
