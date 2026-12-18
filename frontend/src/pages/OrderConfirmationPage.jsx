import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getOrder, getOrderErrorMessage, paymentLabel } from '../api/orderApi'
import OrderStatusProgress from '../components/OrderStatusProgress'
import '../orders.css'

// Page at /orders/:id that shows every detail of one order.
// The cart page opens it right after an order is placed.
function OrderConfirmationPage() {
  const { id } = useParams() // the :id part of the URL
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Load the order when the page appears, or when the id in the URL changes
  useEffect(() => {
    getOrder(id)
      .then((data) => setOrder(data))
      .catch((e) => setError(getOrderErrorMessage(e)))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p>Loading order...</p>
  if (error) return <p className="error">{error}</p>

  return (
    <div>
      <h1>Thank you, {order.customerName}!</h1>
      <p>Your order #{order.id} has been received.</p>

      <div className="order-card">
        <OrderStatusProgress status={order.status} />

        {/* A list of label: value pairs */}
        <dl className="order-details">
          <dt>Order number</dt>
          <dd>#{order.id}</dd>
          <dt>Placed at</dt>
          <dd>{new Date(order.createdAt).toLocaleString()}</dd>
          <dt>Name</dt>
          <dd>{order.customerName}</dd>
          <dt>Delivery address</dt>
          <dd className="address">{order.deliveryAddress}</dd>
          <dt>Phone</dt>
          <dd>{order.phone}</dd>
          <dt>Payment</dt>
          <dd>{paymentLabel(order.paymentMethod)}</dd>
        </dl>

        <ul className="order-items">
          {order.items.map((item) => (
            <li key={item.id}>
              {item.quantity} x {item.itemName} (${item.price.toFixed(2)} each)
            </li>
          ))}
        </ul>
        <p className="order-total">Total: ${order.totalAmount.toFixed(2)}</p>
      </div>

      <p>
        <Link to="/orders">See all orders</Link> · <Link to="/">Back to the menu</Link>
      </p>
    </div>
  )
}

export default OrderConfirmationPage
