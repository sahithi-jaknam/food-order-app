package com.foodorder.controller;

import com.foodorder.dto.OrderRequest;
import com.foodorder.dto.OrderStatusRequest;
import com.foodorder.model.Order;
import com.foodorder.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * REST endpoints for orders. The work is done in OrderService.
 */
@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    /** POST /api/orders places a new order and returns it with its id, total and status. */
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED) // 201 Created instead of 200 OK
    public Order placeOrder(@RequestBody OrderRequest request) {
        return orderService.placeOrder(request);
    }

    /** GET /api/orders returns all orders, newest first. */
    @GetMapping
    public List<Order> getOrders() {
        return orderService.getAllOrders();
    }

    /** PUT /api/orders/{id}/status changes an order's status, e.g. { "status": "DELIVERED" }. */
    @PutMapping("/{id}/status")
    public Order updateStatus(@PathVariable Long id, @RequestBody OrderStatusRequest request) {
        return orderService.updateStatus(id, request.getStatus());
    }
}
