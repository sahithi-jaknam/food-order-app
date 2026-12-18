package com.foodorder.service;

import com.foodorder.model.MenuItem;
import com.foodorder.repository.MenuItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

/**
 * Business logic for the menu. Controllers call the service, the service calls the repository.
 */
@Service
@RequiredArgsConstructor // Lombok: constructor for final fields, so Spring can inject the repository
public class MenuService {

    private final MenuItemRepository menuItemRepository;

    /** Returns every item on the menu. */
    public List<MenuItem> getAllItems() {
        return menuItemRepository.findAll();
    }

    /** Returns only the items in the given category, e.g. "Pizza". */
    public List<MenuItem> getItemsByCategory(String category) {
        return menuItemRepository.findByCategoryIgnoreCase(category);
    }

    /** Adds a new item after checking it is valid. */
    public MenuItem addItem(MenuItem item) {
        validate(item);
        item.setId(null); // always let the database pick the id for new items
        return menuItemRepository.save(item);
    }

    /** Replaces the details of an existing item. Fails with 404 if the id does not exist. */
    public MenuItem updateItem(Long id, MenuItem changes) {
        validate(changes);
        MenuItem existing = findOrThrow(id);
        existing.setName(changes.getName().trim());
        existing.setPrice(changes.getPrice());
        existing.setCategory(changes.getCategory());
        existing.setAvailable(changes.isAvailable());
        return menuItemRepository.save(existing);
    }

    /** Deletes an item. Fails with 404 if the id does not exist. */
    public void deleteItem(Long id) {
        findOrThrow(id); // check it exists first, so we can answer 404
        menuItemRepository.deleteById(id);
    }

    // ----- helpers -----

    /** Looks up an item by id, or throws a 404 Not Found error. */
    private MenuItem findOrThrow(Long id) {
        return menuItemRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Menu item " + id + " not found"));
    }

    /**
     * Checks the rules for a menu item: name must not be empty, price must be greater than 0.
     * Throws a 400 Bad Request error with a message if a rule is broken.
     */
    private void validate(MenuItem item) {
        if (item.getName() == null || item.getName().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Name must not be empty");
        }
        if (item.getPrice() <= 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Price must be greater than 0");
        }
        item.setName(item.getName().trim()); // remove extra spaces around the name
    }
}
