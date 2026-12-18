package com.foodorder.dto;

import com.foodorder.model.OrderStatus;
import lombok.Data;

/**
 * The JSON body for PUT /api/orders/{id}/status, for example: { "status": "PREPARING" }
 * Spring returns 400 Bad Request if the status is not one of the OrderStatus values.
 */
@Data
public class OrderStatusRequest {
    private OrderStatus status;
}
