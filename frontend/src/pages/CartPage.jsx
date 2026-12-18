import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { placeOrder } from '../api/orderApi'
import '../cart.css'

// Shows the items in the cart, lets the user change quantities and place the order
function CartPage() {
  const { cartItems, totalPrice, increaseQuantity, decreaseQuantity, clearCart } = useCart()
  const [customerName, setCustomerName] = useState('')
  const [placing, setPlacing] = useState(false) // true while the order is being sent
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  // Sends the order to the backend, empties the cart and goes to the orders page
  async function handlePlaceOrder(event) {
    event.preventDefault() // stop the form from reloading the page
    if (customerName.trim() === '') {
      setError('Please enter your name.')
      return
    }

    setPlacing(true)
    setError(null)
    try {
      await placeOrder(customerName.trim(), cartItems)
      clearCart()
      navigate('/orders')
    } catch {
      setError('Could not place the order. Is the backend running on port 8080?')
      setPlacing(false)
    }
  }

  if (cartItems.length === 0) {
    return (
      <div>
        <h1>Your cart</h1>
        <p>Your cart is empty. <Link to="/">Go to the menu</Link></p>
      </div>
    )
  }

  return (
    <div>
      <h1>Your cart</h1>
      <ul className="cart-list">
        {cartItems.map((item) => (
          <li key={item.id} className="cart-item">
            <div>
              <strong>{item.name}</strong>
              <span className="unit-price">${item.price.toFixed(2)} each</span>
            </div>
            <div className="quantity">
              <button onClick={() => decreaseQuantity(item.id)} aria-label={`One less ${item.name}`}>
                -
              </button>
              <span>{item.quantity}</span>
              <button onClick={() => increaseQuantity(item.id)} aria-label={`One more ${item.name}`}>
                +
              </button>
              <span className="line-total">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          </li>
        ))}
      </ul>

      <p className="cart-total">Total: ${totalPrice.toFixed(2)}</p>

      <form className="order-form" onSubmit={handlePlaceOrder}>
        <label htmlFor="customer-name">Your name</label>
        <input
          id="customer-name"
          value={customerName}
          onChange={(event) => setCustomerName(event.target.value)}
          placeholder="e.g. Sam"
        />
        <button type="submit" disabled={placing}>
          {placing ? 'Placing order...' : 'Place Order'}
        </button>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  )
}

export default CartPage
