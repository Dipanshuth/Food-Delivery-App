package com.fooddelivery.backend.controller;

import com.fooddelivery.backend.model.FoodItem;
import com.fooddelivery.backend.model.Restaurant;
import com.fooddelivery.backend.repository.FoodItemRepository;
import com.fooddelivery.backend.repository.RestaurantRepository;
import com.fooddelivery.backend.service.FuzzySearchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/public")
public class PublicApiController {

    @Autowired
    private RestaurantRepository restaurantRepository;

    @Autowired
    private FoodItemRepository foodItemRepository;

    @Autowired
    private FuzzySearchService fuzzySearchService;

    @GetMapping("/restaurants")
    public ResponseEntity<List<Restaurant>> getAllOpenRestaurants() {
        return ResponseEntity.ok(restaurantRepository.findByIsOpenTrue());
    }

    @GetMapping("/restaurants/{id}")
    public ResponseEntity<Restaurant> getRestaurantById(@PathVariable String id) {
        return restaurantRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/restaurants/{id}/menu")
    public ResponseEntity<List<FoodItem>> getRestaurantMenu(@PathVariable String id) {
        return ResponseEntity.ok(foodItemRepository.findByRestaurantId(id));
    }

    @GetMapping("/food/search")
    public ResponseEntity<List<FoodItem>> globalSearchFood(@RequestParam String query) {
        List<FoodItem> allAvailableFood = foodItemRepository.findAll().stream()
                .filter(FoodItem::isAvailable)
                .filter(item -> item.getRestaurant() != null && item.getRestaurant().isOpen())
                .collect(Collectors.toList());

        List<FoodItem> matchedItems = allAvailableFood.stream()
                .filter(item -> fuzzySearchService.match(query, item.getName()))
                .collect(Collectors.toList());

        return ResponseEntity.ok(matchedItems);
    }
}
