package com.fooddelivery.backend.model;

import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;
import lombok.NoArgsConstructor;

@Entity
@DiscriminatorValue("VEG")
@NoArgsConstructor
public class VegFood extends FoodItem {
    // Uses containsDairy and isJain from base class
}
