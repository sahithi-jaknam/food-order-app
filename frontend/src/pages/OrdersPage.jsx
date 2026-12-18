import { useEffect, useState } from 'react'
import { getOrders } from '../api/orderApi'
import '../orders.css'

// Lists all orders from the backend, newest first, with their status
function OrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Load the orders once, when the page first appears
  useEffect(() => {
    getOrders()
      .then((data) => setOrders(data))
      .catch(() => setError('Could not load the orders. Is the backend running on port 8080?'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Loading orders...</p>
  if (error) return <p className="error">{error}</p>

  return (
    <div>
      <h1>Orders</h1>
      {orders.length === 0 && <p>No orders yet.</p>}
      <ul className="order-list">
        {orders.map((order) => (
          <li key={order.id} className="order-card">
            <div className="order-header">
              <strong>
                Order #{order.id}: {order.customerName}
              </strong>
              {/* e.g. class "status status-PLACED", so each status can have its own color */}
              <span className={`status status-${order.status}`}>{order.status.replaceAll('_', ' ')}</span>
            </div>
            <p className="order-date">{new Date(order.createdAt).toLocaleString()}</p>
            <ul className="order-items">
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.quantity} x {item.itemName} (${item.price.toFixed(2)})
                </li>
              ))}
            </ul>
            <p className="order-total">Total: ${order.totalAmount.toFixed(2)}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default OrdersPage
