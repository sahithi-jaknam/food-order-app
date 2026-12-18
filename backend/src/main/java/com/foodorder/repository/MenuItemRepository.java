package com.foodorder.repository;

import com.foodorder.model.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/**
 * Database access for menu items. Spring Data writes the code for us:
 * findAll(), findById(), save(), deleteById() and more come for free.
 */
public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {

    /**
     * Finds items in one category, ignoring upper/lower case ("pizza" matches "Pizza").
     * Spring Data builds the query from the method name.
     */
    List<MenuItem> findByCategoryIgnoreCase(String category);
}
