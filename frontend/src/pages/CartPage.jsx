import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { placeOrder, getOrderErrorMessage, PAYMENT_METHODS } from '../api/orderApi'
import '../cart.css'

// Empty checkout form. paymentMethod starts on the first choice in the dropdown.
const EMPTY_DETAILS = {
  customerName: '',
  deliveryAddress: '',
  phone: '',
  paymentMethod: PAYMENT_METHODS[0].value,
}

// Shows the items in the cart, lets the user change quantities,
// fill in delivery details and place the order
function CartPage() {
  const { cartItems, totalPrice, increaseQuantity, decreaseQuantity, clearCart } = useCart()
  const [details, setDetails] = useState(EMPTY_DETAILS)
  const [placing, setPlacing] = useState(false) // true while the order is being sent
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  // One change handler for every field: the field's "name" says which value to update
  function handleChange(event) {
    setDetails({ ...details, [event.target.name]: event.target.value })
  }

  // Sends the order to the backend, empties the cart and opens the confirmation page
  async function handlePlaceOrder(event) {
    event.preventDefault() // stop the form from reloading the page

    // Quick check in the browser. The backend checks again, so it is safe either way.
    if (!details.customerName.trim() || !details.deliveryAddress.trim() || !details.phone.trim()) {
      setError('Please fill in your name, delivery address and phone number.')
      return
    }

    setPlacing(true)
    setError(null)
    try {
      const order = await placeOrder(
        {
          customerName: details.customerName.trim(),
          deliveryAddress: details.deliveryAddress.trim(),
          phone: details.phone.trim(),
          paymentMethod: details.paymentMethod,
        },
        cartItems,
      )
      clearCart()
      navigate(`/orders/${order.id}`) // go to the confirmation page for the new order
    } catch (e) {
      setError(getOrderErrorMessage(e))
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

      <h2>Delivery details</h2>
      <form className="checkout-form" onSubmit={handlePlaceOrder}>
        <label htmlFor="customerName">Your name</label>
        <input
          id="customerName"
          name="customerName"
          value={details.customerName}
          onChange={handleChange}
          placeholder="e.g. Sam"
        />

        <label htmlFor="deliveryAddress">Delivery address</label>
        <textarea
          id="deliveryAddress"
          name="deliveryAddress"
          value={details.deliveryAddress}
          onChange={handleChange}
          rows={3}
          placeholder="House number, street, city"
        />

        <label htmlFor="phone">Phone</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={details.phone}
          onChange={handleChange}
          placeholder="e.g. 9876543210"
        />

        <label htmlFor="paymentMethod">Payment method</label>
        <select id="paymentMethod" name="paymentMethod" value={details.paymentMethod} onChange={handleChange}>
          {PAYMENT_METHODS.map((method) => (
            <option key={method.value} value={method.value}>
              {method.label}
            </option>
          ))}
        </select>

        <button type="submit" disabled={placing}>
          {placing ? 'Placing order...' : `Place Order ($${totalPrice.toFixed(2)})`}
        </button>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  )
}

export default CartPage
