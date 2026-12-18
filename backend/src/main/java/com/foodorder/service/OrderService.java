package com.foodorder.service;

import com.foodorder.dto.OrderItemRequest;
import com.foodorder.dto.OrderRequest;
import com.foodorder.model.Order;
import com.foodorder.model.OrderItem;
import com.foodorder.model.OrderStatus;
import com.foodorder.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Business logic for orders: placing an order, listing orders and changing an order's status.
 */
@Service
@RequiredArgsConstructor // Lombok: constructor for final fields, so Spring can inject the repository
public class OrderService {

    private final OrderRepository orderRepository;

    /**
     * Creates a new order from the request: checks the input, copies the items,
     * calculates the total and sets the status to PLACED.
     */
    public Order placeOrder(OrderRequest request) {
        // Check the input first. A bad request gets a 400 Bad Request response.
        if (request.getCustomerName() == null || request.getCustomerName().isBlank()) {
            throw badRequest("Customer name is required");
        }
        if (request.getItems() == null || request.getItems().isEmpty()) {
            throw badRequest("An order needs at least one item");
        }

        Order order = new Order();
        order.setCustomerName(request.getCustomerName().trim());
        order.setStatus(OrderStatus.PLACED);
        order.setCreatedAt(LocalDateTime.now());

        double total = 0;
        for (OrderItemRequest itemRequest : request.getItems()) {
            if (itemRequest.getName() == null || itemRequest.getName().isBlank()) {
                throw badRequest("Every item needs a name");
            }
            if (itemRequest.getPrice() < 0) {
                throw badRequest("Price cannot be negative");
            }
            if (itemRequest.getQuantity() < 1) {
                throw badRequest("Quantity must be at least 1");
            }

            OrderItem item = new OrderItem();
            item.setItemName(itemRequest.getName());
            item.setPrice(itemRequest.getPrice());
            item.setQuantity(itemRequest.getQuantity());
            order.addItem(item);

            total += itemRequest.getPrice() * itemRequest.getQuantity();
        }

        // Round to 2 decimals (cents). Adding doubles can give values like 23.470000000000002.
        order.setTotalAmount(Math.round(total * 100) / 100.0);

        // Saving the order also saves its items (cascade = ALL in Order)
        return orderRepository.save(order);
    }

    /** Returns all orders, newest first. */
    public List<Order> getAllOrders() {
        return orderRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"));
    }

    /** Changes the status of one order. Returns 404 Not Found if there is no order with that id. */
    public Order updateStatus(Long id, OrderStatus status) {
        if (status == null) {
            throw badRequest("Status is required");
        }
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Order " + id + " not found"));
        order.setStatus(status);
        return orderRepository.save(order);
    }

    /** Small helper that builds a 400 Bad Request error with a message. */
    private ResponseStatusException badRequest(String message) {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
    }
}
