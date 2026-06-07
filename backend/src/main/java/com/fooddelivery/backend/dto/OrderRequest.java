package com.fooddelivery.backend.dto;

import lombok.Data;
import java.util.List;

@Data
public class OrderRequest {
    private String restaurantId;
    private List<OrderItemRequest> items;
    private String paymentMethod;
    private String couponCode;

    @Data
    public static class OrderItemRequest {
        private String foodItemId;
        private int quantity;
        private String specialInstructions;
    }
}
