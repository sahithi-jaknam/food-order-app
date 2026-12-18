import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import MenuPage from './pages/MenuPage'
import AdminMenuPage from './pages/AdminMenuPage'
import CartPage from './pages/CartPage'
import OrdersPage from './pages/OrdersPage'
import OrderConfirmationPage from './pages/OrderConfirmationPage'
import CartProvider from './context/CartProvider'
import { useCart } from './context/CartContext'
import './App.css'
import './cart.css'

// Links to every page. The cart link shows how many items are in the cart.
function Nav() {
  const { totalCount } = useCart()
  return (
    <nav className="nav">
      <Link to="/">Menu</Link>
      <Link to="/cart">Cart ({totalCount})</Link>
      <Link to="/orders">Orders</Link>
      <Link to="/admin">Admin</Link>
    </nav>
  )
}

// Sets up the pages of the app. Add new pages as new <Route> entries.
// CartProvider wraps everything, so every page can use the cart.
function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <main className="container">
          <Nav />
          <Routes>
            <Route path="/" element={<MenuPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/orders/:id" element={<OrderConfirmationPage />} />
            <Route path="/admin" element={<AdminMenuPage />} />
          </Routes>
        </main>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
