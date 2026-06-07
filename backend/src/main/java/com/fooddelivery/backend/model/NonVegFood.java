package com.fooddelivery.backend.model;

import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;
import lombok.NoArgsConstructor;

@Entity
@DiscriminatorValue("NON_VEG")
@NoArgsConstructor
public class NonVegFood extends FoodItem {
    // Uses meatType and spiceLevel from base class
}
