package com.foodorder.repository;

import com.foodorder.model.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * Database access for menu items. Spring Data writes the code for us:
 * findAll(), save(), deleteById() and more come for free.
 */
public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {
}
