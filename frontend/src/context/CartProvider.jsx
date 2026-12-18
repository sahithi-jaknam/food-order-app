import { useState } from 'react'
import { CartContext } from './CartContext'

// Holds the cart and the functions that change it, and shares them with every child component.
// Each cart item looks like: { id, name, price, quantity }
function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])

  // Adds one of a menu item. If it is already in the cart, the quantity goes up by 1.
  function addToCart(menuItem) {
    setCartItems((items) => {
      const existing = items.find((item) => item.id === menuItem.id)
      if (existing) {
        return items.map((item) =>
          item.id === menuItem.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }
      return [...items, { id: menuItem.id, name: menuItem.name, price: menuItem.price, quantity: 1 }]
    })
  }

  // The + button: one more of this item
  function increaseQuantity(id) {
    setCartItems((items) =>
      items.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item)),
    )
  }

  // The - button: one less of this item. At 0 the item is removed from the cart.
  function decreaseQuantity(id) {
    setCartItems((items) =>
      items
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  // Empties the cart, e.g. after the order is placed
  function clearCart() {
    setCartItems([])
  }

  // Calculated from the items on every render, so it is always up to date
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  const value = {
    cartItems,
    totalPrice,
    totalCount,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartProvider
