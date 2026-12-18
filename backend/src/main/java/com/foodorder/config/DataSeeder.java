package com.foodorder.config;

import com.foodorder.model.MenuItem;
import com.foodorder.repository.MenuItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

/**
 * Fills the database with sample menu items when the app starts.
 * H2 is in-memory, so the data is recreated on every start.
 */
@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final MenuItemRepository menuItemRepository;

    @Override
    public void run(String... args) {
        // Only seed when the table is empty
        if (menuItemRepository.count() > 0) {
            return;
        }

        // id is null: the database generates it
        menuItemRepository.saveAll(List.of(
                new MenuItem(null, "Margherita Pizza", 9.99, "Pizza", true),
                new MenuItem(null, "Pepperoni Pizza", 11.49, "Pizza", true),
                new MenuItem(null, "Cheeseburger", 8.49, "Burgers", true),
                new MenuItem(null, "Veggie Burger", 7.99, "Burgers", true),
                new MenuItem(null, "French Fries", 3.49, "Sides", true),
                new MenuItem(null, "Spaghetti Bolognese", 10.99, "Pasta", true),
                new MenuItem(null, "Coke", 1.99, "Drinks", true),
                new MenuItem(null, "Chocolate Brownie", 4.49, "Desserts", false)
        ));
    }
}
