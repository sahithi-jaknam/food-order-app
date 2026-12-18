import { useEffect, useState } from 'react'
import { getMenu } from '../api/menuApi'
import AddToCartButton from '../components/AddToCartButton'

// Shows the menu loaded from the backend
function MenuPage() {
  const [items, setItems] = useState([])     // menu items from the API
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Load the menu once, when the page first appears
  useEffect(() => {
    getMenu()
      .then((data) => setItems(data))
      .catch(() => setError('Could not load the menu. Is the backend running on port 8080?'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Loading menu...</p>
  if (error) return <p className="error">{error}</p>

  return (
    <div>
      <h1>Menu</h1>
      <ul className="menu-list">
        {items.map((item) => (
          <li key={item.id} className="menu-item">
            <div>
              <strong>{item.name}</strong>
              <span className="category">{item.category}</span>
              {!item.available && <span className="sold-out">Sold out</span>}
            </div>
            <div>
              <span className="price">${item.price.toFixed(2)}</span>
              <AddToCartButton item={item} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default MenuPage
