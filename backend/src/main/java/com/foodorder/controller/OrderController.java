package com.foodorder.controller;

import com.foodorder.dto.OrderRequest;
import com.foodorder.dto.OrderStatusRequest;
import com.foodorder.model.Order;
import com.foodorder.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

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

    /** GET /api/orders/{id} returns one order with all its details. */
    @GetMapping("/{id}")
    public Order getOrder(@PathVariable Long id) {
        return orderService.getOrder(id);
    }

    /** PUT /api/orders/{id}/status changes an order's status, e.g. { "status": "DELIVERED" }. */
    @PutMapping("/{id}/status")
    public Order updateStatus(@PathVariable Long id, @RequestBody OrderStatusRequest request) {
        return orderService.updateStatus(id, request.getStatus());
    }

    /** PUT /api/orders/{id}/cancel cancels an order. Only works while its status is PLACED. */
    @PutMapping("/{id}/cancel")
    public Order cancelOrder(@PathVariable Long id) {
        return orderService.cancelOrder(id);
    }

    /**
     * Turns errors from the service (like "Phone number is required") into a JSON answer
     * such as {"error": "Phone number is required"}, so the frontend can show the message.
     */
    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<Map<String, String>> handleError(ResponseStatusException e) {
        return ResponseEntity.status(e.getStatusCode()).body(Map.of("error", e.getReason()));
    }
}
