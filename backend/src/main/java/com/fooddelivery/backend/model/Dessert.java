package com.fooddelivery.backend.model;

import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;
import lombok.NoArgsConstructor;

@Entity
@DiscriminatorValue("DESSERT")
@NoArgsConstructor
public class Dessert extends FoodItem {
    // Uses sugarFree from base class
}
