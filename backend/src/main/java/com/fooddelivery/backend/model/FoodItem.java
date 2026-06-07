package com.fooddelivery.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "food_items")
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)
@DiscriminatorColumn(name = "item_type", discriminatorType = DiscriminatorType.STRING)
@Data
@NoArgsConstructor
public abstract class FoodItem {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    private String name;
    private double price;

    @Enumerated(EnumType.STRING)
    private FoodCategory category;

    private boolean available = true;
    private int preparationTime;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "restaurant_id")
    @JsonIgnore
    private Restaurant restaurant;

    // Subclass specific fields can be stored in the same table
    // For VegFood
    private Boolean containsDairy;
    private Boolean isJain;

    // For NonVegFood
    private String meatType;
    private String spiceLevel;

    // For VeganFood
    private Boolean glutenFree;

    // For Dessert
    private Boolean sugarFree;
}
