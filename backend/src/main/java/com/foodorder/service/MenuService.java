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

    /**
     * Returns menu items, optionally filtered.
     * category: only items in this category, e.g. "Pizza" (null or empty = all categories)
     * search:   only items whose name contains this text, e.g. "piz" (null or empty = no search)
     * Both filters can be used together.
     */
    public List<MenuItem> getItems(String category, String search) {
        boolean hasCategory = category != null && !category.isBlank();
        boolean hasSearch = search != null && !search.isBlank();

        if (hasCategory && hasSearch) {
            return menuItemRepository.findByCategoryIgnoreCaseAndNameContainingIgnoreCase(category, search.trim());
        }
        if (hasCategory) {
            return menuItemRepository.findByCategoryIgnoreCase(category);
        }
        if (hasSearch) {
            return menuItemRepository.findByNameContainingIgnoreCase(search.trim());
        }
        return menuItemRepository.findAll();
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
        existing.setImageUrl(changes.getImageUrl());
        return menuItemRepository.save(existing);
    }

    /** Flips an item between available and sold out. Fails with 404 if the id does not exist. */
    public MenuItem toggleAvailability(Long id) {
        MenuItem item = findOrThrow(id);
        item.setAvailable(!item.isAvailable());
        return menuItemRepository.save(item);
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

        // The image is optional: store an empty or blank URL as "no image" (null)
        if (item.getImageUrl() == null || item.getImageUrl().isBlank()) {
            item.setImageUrl(null);
        } else {
            item.setImageUrl(item.getImageUrl().trim());
        }
    }
}
