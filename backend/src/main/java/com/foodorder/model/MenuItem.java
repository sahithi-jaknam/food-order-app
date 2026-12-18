package com.foodorder.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * One food or drink on the menu. JPA turns this class into a MENU_ITEM table.
 */
@Entity
@Data               // Lombok: getters, setters, toString, equals, hashCode
@NoArgsConstructor  // JPA needs an empty constructor
@AllArgsConstructor
public class MenuItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // the database picks the id
    private Long id;

    private String name;

    private double price;

    private String category; // e.g. "Pizza", "Drinks"

    private boolean available; // false = sold out

    private String imageUrl; // optional picture of the item, e.g. "/images/menu/pizza.svg" or a full https:// link
}
