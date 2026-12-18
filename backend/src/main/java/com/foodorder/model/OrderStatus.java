package com.foodorder.model;

/**
 * The steps an order goes through. A new order always starts as PLACED.
 * Using an enum means only these values are allowed.
 */
public enum OrderStatus {
    PLACED,
    PREPARING,
    OUT_FOR_DELIVERY,
    DELIVERED,
    CANCELLED
}
