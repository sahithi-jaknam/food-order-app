import { useEffect, useState } from 'react'
import { getMenu } from '../api/menuApi'
import AddToCartButton from '../components/AddToCartButton'

// Shows the menu loaded from the backend, with buttons to filter by category
// and an "Add to cart" button on each item
function MenuPage() {
  const [items, setItems] = useState([])           // items currently shown
  const [categories, setCategories] = useState([]) // all category names, for the buttons
  const [selectedCategory, setSelectedCategory] = useState('') // '' means "All"
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Load the full menu once, to find out which categories exist
  useEffect(() => {
    getMenu()
      .then((data) => {
        // Collect each category name once, sorted A-Z
        const names = [...new Set(data.map((item) => item.category))].sort()
        setCategories(names)
      })
      .catch(() => setError('Could not load the menu. Is the backend running on port 8080?'))
  }, [])

  // Load the items again every time the selected category changes.
  // The backend does the filtering with GET /api/menu?category=...
  useEffect(() => {
    getMenu(selectedCategory)
      .then((data) => setItems(data))
      .catch(() => setError('Could not load the menu. Is the backend running on port 8080?'))
      .finally(() => setLoading(false))
  }, [selectedCategory])

  // Called when a filter button is clicked: show "Loading..." and pick the new category
  function selectCategory(name) {
    setLoading(true)
    setSelectedCategory(name)
  }

  if (error) return <p className="error">{error}</p>

  return (
    <div>
      <h1>Menu</h1>

      {/* Category filter buttons: "All" plus one button per category */}
      <div className="filters">
        {['', ...categories].map((name) => (
          <button
            key={name || 'all'}
            className={name === selectedCategory ? 'filter active' : 'filter'}
            onClick={() => selectCategory(name)}
          >
            {name || 'All'}
          </button>
        ))}
      </div>

      {loading ? (
        <p>Loading menu...</p>
      ) : (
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
      )}
    </div>
  )
}

export default MenuPage
