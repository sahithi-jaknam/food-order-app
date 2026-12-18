package com.foodorder.model;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * A customer's order. One order has many order items.
 */
@Entity
@Table(name = "orders") // "order" is a reserved word in SQL, so the table is called "orders"
@Data
@NoArgsConstructor // JPA needs an empty constructor
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // the database picks the id
    private Long id;

    private String customerName;

    private String deliveryAddress;

    private String phone;

    @Enumerated(EnumType.STRING) // store as text ("UPI"), not as a number
    private PaymentMethod paymentMethod;

    private double totalAmount; // sum of price * quantity for all items

    @Enumerated(EnumType.STRING) // store the status as text ("PLACED"), not as a number
    private OrderStatus status;

    private LocalDateTime createdAt;

    /*
     * The items in this order.
     * mappedBy = "order": the OrderItem table holds the link (an order_id column).
     * cascade = ALL: saving the order also saves its items.
     * EAGER: load the items together with the order, so they are always in the JSON.
     */
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    private List<OrderItem> items = new ArrayList<>();

    /** Adds an item to this order and links the item back to the order. */
    public void addItem(OrderItem item) {
        item.setOrder(this);
        items.add(item);
    }
}
