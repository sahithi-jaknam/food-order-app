package com.foodorder.repository;

import com.foodorder.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * Database access for orders. Order items are saved and loaded together with their order,
 * so they don't need a repository of their own.
 */
public interface OrderRepository extends JpaRepository<Order, Long> {
}
