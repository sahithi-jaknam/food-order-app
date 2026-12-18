package com.foodorder.dto;

import com.foodorder.model.PaymentMethod;
import lombok.Data;

import java.util.List;

/**
 * The JSON body for POST /api/orders, for example:
 * {
 *   "customerName": "Sam",
 *   "deliveryAddress": "12 Main Street",
 *   "phone": "9876543210",
 *   "paymentMethod": "UPI",
 *   "items": [ { "name": "Coke", "price": 1.99, "quantity": 2 } ]
 * }
 */
@Data
public class OrderRequest {
    private String customerName;
    private String deliveryAddress;
    private String phone;
    private PaymentMethod paymentMethod; // CASH_ON_DELIVERY or UPI
    private List<OrderItemRequest> items;
}
