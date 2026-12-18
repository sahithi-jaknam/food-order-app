import { useEffect, useState } from 'react'
import { getMenu } from '../api/menuApi'
import AddToCartButton from '../components/AddToCartButton'
import MenuItemImage from '../components/MenuItemImage'

// Shows the menu loaded from the backend, with category filter buttons, a search box,
// a sort dropdown, and an "Add to cart" button on each item
function MenuPage() {
  const [items, setItems] = useState([])           // items returned by the backend
  const [categories, setCategories] = useState([]) // all category names, for the buttons
  const [selectedCategory, setSelectedCategory] = useState('') // '' means "All"
  const [search, setSearch] = useState('')         // text typed in the search box
  const [sortOrder, setSortOrder] = useState('')   // '', 'price-asc' or 'price-desc'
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

  // Load the items again every time the category or the search text changes.
  // The backend does the filtering with GET /api/menu?category=...&search=...
  useEffect(() => {
    // When the user types fast, an older request can finish after a newer one.
    // "ignore" makes sure we only show the answer to the latest request.
    let ignore = false
    getMenu(selectedCategory, search.trim())
      .then((data) => {
        if (!ignore) setItems(data)
      })
      .catch(() => setError('Could not load the menu. Is the backend running on port 8080?'))
      .finally(() => setLoading(false))
    return () => {
      ignore = true
    }
  }, [selectedCategory, search])

  // Called when a filter button is clicked: show "Loading..." and pick the new category
  function selectCategory(name) {
    setLoading(true)
    setSelectedCategory(name)
  }

  // Sort a copy of the items by price. The original list stays in the backend's order.
  const sortedItems = [...items]
  if (sortOrder === 'price-asc') sortedItems.sort((a, b) => a.price - b.price)
  if (sortOrder === 'price-desc') sortedItems.sort((a, b) => b.price - a.price)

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

      {/* Search box and sort dropdown */}
      <div className="menu-controls">
        <input
          type="search"
          placeholder="Search the menu..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
          <option value="">Sort: default</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
      </div>

      {loading ? (
        <p>Loading menu...</p>
      ) : sortedItems.length === 0 ? (
        <p>No items match your search.</p>
      ) : (
        <ul className="menu-list">
          {sortedItems.map((item) => (
            <li key={item.id} className="menu-item">
              <MenuItemImage item={item} />
              <div className="item-info">
                <strong>{item.name}</strong>
                <span className="category">{item.category}</span>
                {!item.available && <span className="sold-out">Sold out</span>}
              </div>
              <div>
                <span className="price">${item.price.toFixed(2)}</span>
                {/* AddToCartButton is disabled when the item is sold out */}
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
