package com.foodorder.dto;

import lombok.Data;

import java.util.List;

/**
 * The JSON body for POST /api/orders, for example:
 * { "customerName": "Sam", "items": [ { "name": "Coke", "price": 1.99, "quantity": 2 } ] }
 */
@Data
public class OrderRequest {
    private String customerName;
    private List<OrderItemRequest> items;
}
