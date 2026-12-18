import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getOrders, cancelOrder, getOrderErrorMessage, paymentLabel } from '../api/orderApi'
import OrderStatusProgress from '../components/OrderStatusProgress'
import '../orders.css'

// Lists all orders from the backend, newest first, with a status progress
// and a Cancel button for orders that are still PLACED
function OrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [cancellingId, setCancellingId] = useState(null) // id of the order being cancelled right now

  // Load the orders once, when the page first appears
  useEffect(() => {
    getOrders()
      .then((data) => setOrders(data))
      .catch((e) => setError(getOrderErrorMessage(e)))
      .finally(() => setLoading(false))
  }, [])

  // Asks the user to confirm, cancels the order on the backend,
  // then swaps the updated order into the list
  async function handleCancel(order) {
    if (!window.confirm(`Cancel order #${order.id}?`)) return

    setCancellingId(order.id)
    setError(null)
    try {
      const updated = await cancelOrder(order.id)
      setOrders((list) => list.map((o) => (o.id === updated.id ? updated : o)))
    } catch (e) {
      // e.g. the kitchen already started preparing it
      setError(getOrderErrorMessage(e))
    } finally {
      setCancellingId(null)
    }
  }

  if (loading) return <p>Loading orders...</p>

  return (
    <div>
      <h1>Orders</h1>
      {error && <p className="error">{error}</p>}
      {orders.length === 0 && !error && <p>No orders yet.</p>}
      <ul className="order-list">
        {orders.map((order) => (
          <li key={order.id} className="order-card">
            <div className="order-header">
              <Link to={`/orders/${order.id}`}>
                <strong>
                  Order #{order.id}: {order.customerName}
                </strong>
              </Link>
              {/* Only orders that are still PLACED can be cancelled */}
              {order.status === 'PLACED' && (
                <button
                  className="cancel-button"
                  onClick={() => handleCancel(order)}
                  disabled={cancellingId === order.id}
                >
                  {cancellingId === order.id ? 'Cancelling...' : 'Cancel'}
                </button>
              )}
            </div>
            <p className="order-date">
              {new Date(order.createdAt).toLocaleString()} · {paymentLabel(order.paymentMethod)}
            </p>

            <OrderStatusProgress status={order.status} />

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
