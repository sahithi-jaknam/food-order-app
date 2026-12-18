package com.foodorder.controller;

import com.foodorder.model.MenuItem;
import com.foodorder.service.MenuService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

/**
 * REST endpoints for the menu. Spring turns the returned objects into JSON.
 */
@RestController
@RequestMapping("/api/menu")
@RequiredArgsConstructor
public class MenuController {

    private final MenuService menuService;

    /**
     * GET /api/menu returns all menu items.
     * GET /api/menu?category=Pizza returns only the items in that category.
     * GET /api/menu?search=piz returns items whose name contains "piz" (any upper/lower case).
     * GET /api/menu?category=Pizza&search=pep uses both filters.
     */
    @GetMapping
    public List<MenuItem> getMenu(@RequestParam(required = false) String category,
                                  @RequestParam(required = false) String search) {
        return menuService.getItems(category, search);
    }

    /** POST /api/menu adds a new item. The item is sent as JSON in the request body. */
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED) // answer 201 Created instead of 200 OK
    public MenuItem addItem(@RequestBody MenuItem item) {
        return menuService.addItem(item);
    }

    /** PUT /api/menu/{id} updates the item with that id. */
    @PutMapping("/{id}")
    public MenuItem updateItem(@PathVariable Long id, @RequestBody MenuItem item) {
        return menuService.updateItem(id, item);
    }

    /** PATCH /api/menu/{id}/availability flips the item between available and sold out. No body needed. */
    @PatchMapping("/{id}/availability")
    public MenuItem toggleAvailability(@PathVariable Long id) {
        return menuService.toggleAvailability(id);
    }

    /** DELETE /api/menu/{id} deletes the item with that id. */
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT) // answer 204 No Content: success, nothing to send back
    public void deleteItem(@PathVariable Long id) {
        menuService.deleteItem(id);
    }

    /**
     * Turns errors from the service (like "Price must be greater than 0") into a JSON answer
     * such as {"error": "Price must be greater than 0"}, so the frontend can show the message.
     */
    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<Map<String, String>> handleError(ResponseStatusException e) {
        return ResponseEntity.status(e.getStatusCode()).body(Map.of("error", e.getReason()));
    }
}
