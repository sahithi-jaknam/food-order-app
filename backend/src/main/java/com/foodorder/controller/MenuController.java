package com.foodorder.controller;

import com.foodorder.model.MenuItem;
import com.foodorder.service.MenuService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * REST endpoints for the menu. Spring turns the returned objects into JSON.
 */
@RestController
@RequestMapping("/api/menu")
@RequiredArgsConstructor
public class MenuController {

    private final MenuService menuService;

    /** GET http://localhost:8080/api/menu returns all menu items. */
    @GetMapping
    public List<MenuItem> getMenu() {
        return menuService.getAllItems();
    }
}
