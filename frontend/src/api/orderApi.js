import axios from 'axios'

// Address of the Spring Boot backend
const API_BASE_URL = 'http://localhost:8080/api'

// Places an order with POST /api/orders.
// cartItems: [{ name, price, quantity }]. Returns the saved order (with id, totalAmount and status).
export async function placeOrder(customerName, cartItems) {
  const body = {
    customerName,
    items: cartItems.map((item) => ({ name: item.name, price: item.price, quantity: item.quantity })),
  }
  const response = await axios.post(`${API_BASE_URL}/orders`, body)
  return response.data
}

// Fetches all orders, newest first, from GET /api/orders
export async function getOrders() {
  const response = await axios.get(`${API_BASE_URL}/orders`)
  return response.data
}

// Changes an order's status with PUT /api/orders/{id}/status, e.g. status = 'DELIVERED'
export async function updateOrderStatus(id, status) {
  const response = await axios.put(`${API_BASE_URL}/orders/${id}/status`, { status })
  return response.data
}
