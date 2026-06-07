package com.fooddelivery.backend.model;

import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;
import lombok.NoArgsConstructor;

@Entity
@DiscriminatorValue("VEGAN")
@NoArgsConstructor
public class VeganFood extends FoodItem {
    // Uses glutenFree from base class
}
