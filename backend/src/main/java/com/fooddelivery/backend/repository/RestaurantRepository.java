package com.fooddelivery.backend.repository;

import com.fooddelivery.backend.model.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RestaurantRepository extends JpaRepository<Restaurant, String> {
    List<Restaurant> findByNameContainingIgnoreCase(String name);
    List<Restaurant> findByIsOpenTrue();
}
