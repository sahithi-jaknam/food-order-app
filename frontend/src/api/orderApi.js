import axios from 'axios'

// Address of the Spring Boot backend
const API_BASE_URL = 'http://localhost:8080/api'

// The payment methods the backend accepts, with a friendly label for the dropdown
export const PAYMENT_METHODS = [
  { value: 'CASH_ON_DELIVERY', label: 'Cash on delivery' },
  { value: 'UPI', label: 'UPI' },
]

// Returns the friendly label for a payment method, e.g. 'CASH_ON_DELIVERY' -> 'Cash on delivery'
export function paymentLabel(value) {
  const method = PAYMENT_METHODS.find((m) => m.value === value)
  return method ? method.label : value
}

// Places an order with POST /api/orders.
// details: { customerName, deliveryAddress, phone, paymentMethod }
// cartItems: [{ name, price, quantity }]
// Returns the saved order (with id, totalAmount and status).
export async function placeOrder(details, cartItems) {
  const body = {
    ...details,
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

// Fetches one order from GET /api/orders/{id}
export async function getOrder(id) {
  const response = await axios.get(`${API_BASE_URL}/orders/${id}`)
  return response.data
}

// Changes an order's status with PUT /api/orders/{id}/status, e.g. status = 'DELIVERED'
export async function updateOrderStatus(id, status) {
  const response = await axios.put(`${API_BASE_URL}/orders/${id}/status`, { status })
  return response.data
}

// Cancels an order with PUT /api/orders/{id}/cancel and returns the updated order.
// The backend only allows this while the status is PLACED.
export async function cancelOrder(id) {
  const response = await axios.put(`${API_BASE_URL}/orders/${id}/cancel`)
  return response.data
}

// Turns an axios error into a message to show the user.
// The backend sends errors as {"error": "..."}.
export function getOrderErrorMessage(error) {
  return error.response?.data?.error || 'Something went wrong. Is the backend running on port 8080?'
}
