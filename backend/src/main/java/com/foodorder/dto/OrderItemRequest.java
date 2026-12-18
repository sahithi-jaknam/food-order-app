package com.foodorder.dto;

import lombok.Data;

/**
 * One item inside an OrderRequest: { "name": "Coke", "price": 1.99, "quantity": 2 }
 */
@Data
public class OrderItemRequest {
    private String name;
    private double price;
    private int quantity;
}
