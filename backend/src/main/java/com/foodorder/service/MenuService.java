package com.foodorder.service;

import com.foodorder.model.MenuItem;
import com.foodorder.repository.MenuItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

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
}
