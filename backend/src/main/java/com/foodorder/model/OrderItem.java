package com.foodorder.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.ToString;

/**
 * One line in an order, e.g. "2 x Cheeseburger at $8.49".
 * The name and price are copied from the menu when the order is placed,
 * so the order stays the same even if the menu changes later.
 */
@Entity
@Data
@NoArgsConstructor // JPA needs an empty constructor
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // the database picks the id
    private Long id;

    private String itemName;

    private double price; // price of one item

    private int quantity;

    /*
     * The order this item belongs to (an order_id column in the table).
     * @JsonIgnore: don't put the order inside each item in the JSON,
     * otherwise order -> items -> order -> items ... would never end.
     * The Lombok excludes avoid the same endless loop in toString, equals and hashCode.
     */
    @ManyToOne
    @JoinColumn(name = "order_id")
    @JsonIgnore
    @ToString.Exclude
    @EqualsAndHashCode.Exclude
    private Order order;
}
