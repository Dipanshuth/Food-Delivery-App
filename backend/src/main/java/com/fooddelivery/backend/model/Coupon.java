package com.fooddelivery.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "coupons")
@Data
@NoArgsConstructor
public class Coupon {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(unique = true)
    private String code;
    
    private String description;
    
    // e.g. PERCENTAGE, FIXED, FREE_DELIVERY
    private String discountType;
    
    private double discountValue;
    private double minOrderAmount;
    private double maxDiscountAmount;
    private boolean isActive = true;
}
