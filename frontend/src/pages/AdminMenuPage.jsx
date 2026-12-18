import { useEffect, useState } from 'react'
import {
  getMenu,
  addMenuItem,
  updateMenuItem,
  deleteMenuItem,
  toggleAvailability,
  getErrorMessage,
} from '../api/menuApi'
import MenuItemImage from '../components/MenuItemImage'

// Empty form values, used for "add new item" and to reset the form
const EMPTY_FORM = { name: '', price: '', category: '', imageUrl: '', available: true }

// Admin page at /admin: add, edit and delete menu items, and mark them available or sold out
function AdminMenuPage() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState(null) // id of the item being edited, or null when adding
  const [error, setError] = useState(null)

  // Reloads the list from the backend
  function loadItems() {
    getMenu()
      .then((data) => setItems(data))
      .catch((e) => setError(getErrorMessage(e)))
  }

  // Load the list once, when the page first appears
  useEffect(() => {
    loadItems()
  }, [])

  // Updates one form field. Checkboxes use "checked" instead of "value".
  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  // Saves the form: adds a new item, or updates the one being edited
  async function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page
    setError(null)

    // Quick checks in the browser. The backend checks the same rules again.
    const price = Number(form.price)
    if (form.name.trim() === '') {
      setError('Name must not be empty')
      return
    }
    if (!(price > 0)) {
      setError('Price must be greater than 0')
      return
    }

    const item = { ...form, price }
    try {
      if (editingId === null) {
        await addMenuItem(item)
      } else {
        await updateMenuItem(editingId, item)
      }
      resetForm()
      loadItems()
    } catch (e) {
      setError(getErrorMessage(e))
    }
  }

  // Fills the form with an item's details so it can be edited
  function startEdit(item) {
    setEditingId(item.id)
    setForm({
      name: item.name,
      price: String(item.price),
      category: item.category,
      imageUrl: item.imageUrl ?? '', // items without an image have imageUrl null
      available: item.available,
    })
    setError(null)
  }

  // Flips an item between available and sold out, then reloads the list
  async function handleToggle(item) {
    setError(null)
    try {
      await toggleAvailability(item.id)
      loadItems()
    } catch (e) {
      setError(getErrorMessage(e))
    }
  }

  // Clears the form and goes back to "add" mode
  function resetForm() {
    setEditingId(null)
    setForm(EMPTY_FORM)
  }

  // Deletes an item after asking the user to confirm
  async function handleDelete(item) {
    if (!window.confirm(`Delete "${item.name}"?`)) return
    setError(null)
    try {
      await deleteMenuItem(item.id)
      if (editingId === item.id) resetForm()
      loadItems()
    } catch (e) {
      setError(getErrorMessage(e))
    }
  }

  return (
    <div>
      <h1>Admin: Menu</h1>

      {/* Form to add a new item, or edit the selected one */}
      <form className="admin-form" onSubmit={handleSubmit}>
        <h2>{editingId === null ? 'Add item' : 'Edit item'}</h2>
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} />
        </label>
        <label>
          Price
          <input name="price" type="number" step="0.01" value={form.price} onChange={handleChange} />
        </label>
        <label>
          Category
          <input name="category" value={form.category} onChange={handleChange} placeholder="e.g. Pizza" />
        </label>
        <label>
          Image URL (optional)
          <input
            name="imageUrl"
            value={form.imageUrl}
            onChange={handleChange}
            placeholder="e.g. /images/menu/coke.svg or https://..."
          />
        </label>
        <label className="checkbox">
          <input name="available" type="checkbox" checked={form.available} onChange={handleChange} />
          Available
        </label>

        {error && <p className="error">{error}</p>}

        <div className="form-buttons">
          <button type="submit">{editingId === null ? 'Add item' : 'Save changes'}</button>
          {editingId !== null && (
            <button type="button" onClick={resetForm}>Cancel</button>
          )}
        </div>
      </form>

      {/* List of all items, each with an availability toggle, Edit and Delete buttons */}
      <ul className="menu-list">
        {items.map((item) => (
          <li key={item.id} className="menu-item">
            <MenuItemImage item={item} />
            <div className="item-info">
              <strong>{item.name}</strong>
              <span className="category">{item.category}</span>
              <div className="price">${item.price.toFixed(2)}</div>
            </div>
            <div className="item-buttons">
              {/* Shows the current state; clicking it switches to the other one */}
              <button
                className={item.available ? 'toggle available' : 'toggle sold-out-toggle'}
                onClick={() => handleToggle(item)}
                title="Click to switch between Available and Sold out"
              >
                {item.available ? 'Available' : 'Sold out'}
              </button>
              <button onClick={() => startEdit(item)}>Edit</button>
              <button className="danger" onClick={() => handleDelete(item)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default AdminMenuPage
