package com.fooddelivery.backend.controller;

import com.fooddelivery.backend.dto.OrderRequest;
import com.fooddelivery.backend.model.*;
import com.fooddelivery.backend.repository.*;
import com.fooddelivery.backend.security.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private RestaurantRepository restaurantRepository;
    @Autowired
    private FoodItemRepository foodItemRepository;
    @Autowired
    private CouponRepository couponRepository;

    private User getCurrentUser() {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return userRepository.findById(userDetails.getId()).orElseThrow();
    }

    @PostMapping
    public ResponseEntity<?> placeOrder(@RequestBody OrderRequest request) {
        User user = getCurrentUser();
        Restaurant restaurant = restaurantRepository.findById(request.getRestaurantId())
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));

        if (!restaurant.isOpen()) {
            return ResponseEntity.badRequest().body("Restaurant is closed");
        }

        Order order = new Order();
        order.setCustomer(user);
        order.setRestaurant(restaurant);
        order.setOrderTime(LocalDateTime.now());
        order.setPaymentMethod(request.getPaymentMethod());

        double subTotal = 0;
        int maxPrepTime = 0;

        for (OrderRequest.OrderItemRequest itemReq : request.getItems()) {
            FoodItem foodItem = foodItemRepository.findById(itemReq.getFoodItemId())
                    .orElseThrow(() -> new RuntimeException("Food item not found"));
            
            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setItem(foodItem);
            orderItem.setQuantity(itemReq.getQuantity());
            orderItem.setSpecialInstructions(itemReq.getSpecialInstructions());
            
            order.getItems().add(orderItem);
            subTotal += orderItem.getTotal();
            
            if (foodItem.getPreparationTime() > maxPrepTime) {
                maxPrepTime = foodItem.getPreparationTime();
            }
        }

        order.setSubTotal(subTotal);
        order.setTax(subTotal * 0.05);
        order.setEstimatedDeliveryTime(maxPrepTime + 20);

        // Apply coupon logic
        if (request.getCouponCode() != null && !request.getCouponCode().isEmpty()) {
            Optional<Coupon> couponOpt = couponRepository.findByCodeIgnoreCase(request.getCouponCode());
            if (couponOpt.isPresent() && couponOpt.get().isActive()) {
                Coupon coupon = couponOpt.get();
                if (subTotal >= coupon.getMinOrderAmount()) {
                    double discount = 0;
                    if ("PERCENTAGE".equals(coupon.getDiscountType())) {
                        discount = subTotal * (coupon.getDiscountValue() / 100.0);
                        if (discount > coupon.getMaxDiscountAmount()) discount = coupon.getMaxDiscountAmount();
                    } else if ("FIXED".equals(coupon.getDiscountType())) {
                        discount = coupon.getDiscountValue();
                    } else if ("FREE_DELIVERY".equals(coupon.getDiscountType())) {
                        discount = order.getDeliveryCharge();
                    }
                    order.setDiscount(discount);
                    order.setCouponCode(coupon.getCode());
                }
            }
        }

        order.setTotal(order.getSubTotal() + order.getTax() + order.getDeliveryCharge() - order.getDiscount());

        // Process payment
        if ("WALLET".equals(request.getPaymentMethod())) {
            if (user.getWalletBalance() < order.getTotal()) {
                order.setPaymentStatus(PaymentStatus.FAILED);
                return ResponseEntity.badRequest().body("Insufficient wallet balance");
            }
            user.setWalletBalance(user.getWalletBalance() - order.getTotal());
            userRepository.save(user);
            order.setPaymentStatus(PaymentStatus.SUCCESS);
        } else if ("CASH_ON_DELIVERY".equals(request.getPaymentMethod())) {
            order.setPaymentStatus(PaymentStatus.PENDING);
        } else {
            // Assume Card/UPI successful for demo
            order.setPaymentStatus(PaymentStatus.SUCCESS);
        }

        if (order.getPaymentStatus() == PaymentStatus.SUCCESS || order.getPaymentStatus() == PaymentStatus.PENDING) {
            order.setStatus(OrderStatus.CONFIRMED);
            restaurant.setTotalOrders(restaurant.getTotalOrders() + 1);
            user.setLoyaltyPoints(user.getLoyaltyPoints() + (int)(order.getTotal() / 10));
            
            userRepository.save(user);
            restaurantRepository.save(restaurant);
        }

        orderRepository.save(order);
        return ResponseEntity.ok(order);
    }

    @GetMapping("/my-orders")
    public ResponseEntity<List<Order>> getMyOrders() {
        User user = getCurrentUser();
        return ResponseEntity.ok(orderRepository.findByCustomerIdOrderByOrderTimeDesc(user.getId()));
    }
}
