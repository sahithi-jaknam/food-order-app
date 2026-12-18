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

        // id is null: the database generates it.
        // The images live in frontend/public/images/menu, so the frontend serves them.
        menuItemRepository.saveAll(List.of(
                new MenuItem(null, "Margherita Pizza", 9.99, "Pizza", true, "/images/menu/margherita-pizza.svg"),
                new MenuItem(null, "Pepperoni Pizza", 11.49, "Pizza", true, "/images/menu/pepperoni-pizza.svg"),
                new MenuItem(null, "Cheeseburger", 8.49, "Burgers", true, "/images/menu/cheeseburger.svg"),
                new MenuItem(null, "Veggie Burger", 7.99, "Burgers", true, "/images/menu/veggie-burger.svg"),
                new MenuItem(null, "French Fries", 3.49, "Sides", true, "/images/menu/french-fries.svg"),
                new MenuItem(null, "Spaghetti Bolognese", 10.99, "Pasta", true, "/images/menu/spaghetti.svg"),
                new MenuItem(null, "Coke", 1.99, "Drinks", true, "/images/menu/coke.svg"),
                new MenuItem(null, "Chocolate Brownie", 4.49, "Desserts", false, "/images/menu/brownie.svg")
        ));
    }
}
