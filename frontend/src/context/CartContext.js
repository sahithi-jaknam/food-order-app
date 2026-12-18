import { createContext, useContext } from 'react'

// The cart is shared by many pages (menu, cart), so it lives in a React Context.
// CartProvider.jsx fills it with data; components read it with useCart().
export const CartContext = createContext(null)

// Hook to use the cart in any component inside <CartProvider>:
//   const { cartItems, addToCart } = useCart()
export function useCart() {
  const cart = useContext(CartContext)
  if (!cart) {
    throw new Error('useCart must be used inside <CartProvider>')
  }
  return cart
}
