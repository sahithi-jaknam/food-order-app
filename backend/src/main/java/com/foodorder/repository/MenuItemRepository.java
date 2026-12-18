package com.foodorder.repository;

import com.foodorder.model.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/**
 * Database access for menu items. Spring Data writes the code for us:
 * findAll(), findById(), save(), deleteById() and more come for free.
 * For the methods below, Spring Data builds the query from the method name.
 */
public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {

    /** Finds items in one category, ignoring upper/lower case ("pizza" matches "Pizza"). */
    List<MenuItem> findByCategoryIgnoreCase(String category);

    /** Finds items whose name contains the text, ignoring case ("piz" matches "Margherita Pizza"). */
    List<MenuItem> findByNameContainingIgnoreCase(String name);

    /** Both at once: items in the category AND with the text in their name. */
    List<MenuItem> findByCategoryIgnoreCaseAndNameContainingIgnoreCase(String category, String name);
}
