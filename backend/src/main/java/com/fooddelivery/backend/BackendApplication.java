package com.fooddelivery.backend;

import com.fooddelivery.backend.model.*;
import com.fooddelivery.backend.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class BackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(BackendApplication.class, args);
	}

	@Bean
	public CommandLineRunner seedData(RestaurantRepository restaurantRepository,
									  CouponRepository couponRepository,
									  UserRepository userRepository,
									  PasswordEncoder passwordEncoder) {
		return args -> {
			if (restaurantRepository.count() == 0) {
				Restaurant r1 = new Restaurant();
				r1.setName("Spice House");
				r1.setAddress("Sector 128, Noida");
				
				VegFood v1 = new VegFood();
				v1.setName("Paneer Butter Masala");
				v1.setPrice(220);
				v1.setCategory(FoodCategory.VEG);
				v1.setPreparationTime(25);
				v1.setRestaurant(r1);
				r1.getMenu().add(v1);

				NonVegFood nv1 = new NonVegFood();
				nv1.setName("Butter Chicken");
				nv1.setPrice(280);
				nv1.setCategory(FoodCategory.NON_VEG);
				nv1.setPreparationTime(30);
				nv1.setMeatType("Chicken");
				nv1.setSpiceLevel("Medium");
				nv1.setRestaurant(r1);
				r1.getMenu().add(nv1);

				restaurantRepository.save(r1);

				Restaurant r2 = new Restaurant();
				r2.setName("Green Bowl");
				r2.setAddress("Sector 62, Noida");

				VeganFood veg1 = new VeganFood();
				veg1.setName("Tofu Buddha Bowl");
				veg1.setPrice(180);
				veg1.setCategory(FoodCategory.VEGAN);
				veg1.setPreparationTime(20);
				veg1.setRestaurant(r2);
				r2.getMenu().add(veg1);

				restaurantRepository.save(r2);
			}

			if (couponRepository.count() == 0) {
				Coupon c1 = new Coupon();
				c1.setCode("SAVE10");
				c1.setDescription("10% off (min 200, max 50)");
				c1.setDiscountType("PERCENTAGE");
				c1.setDiscountValue(10);
				c1.setMinOrderAmount(200);
				c1.setMaxDiscountAmount(50);
				couponRepository.save(c1);

				Coupon c2 = new Coupon();
				c2.setCode("FREED");
				c2.setDescription("Free delivery (min 300)");
				c2.setDiscountType("FREE_DELIVERY");
				c2.setMinOrderAmount(300);
				couponRepository.save(c2);
			}

			if (userRepository.count() == 0) {
				User u = new User();
				u.setName("Admin");
				u.setEmail("admin@example.com");
				u.setPassword(passwordEncoder.encode("admin"));
				u.setRole(Role.ADMIN);
				userRepository.save(u);

				User u2 = new User();
				u2.setName("Prashant Tripathi");
				u2.setEmail("tripathiprashant172@gmail.com");
				u2.setPassword(passwordEncoder.encode("password"));
				u2.setRole(Role.CUSTOMER);
				u2.setWalletBalance(500);
				u2.setPhone("9236607018");
				u2.setAddress("Hostel - JIIT Noida");
				userRepository.save(u2);
			}
		};
	}
}
