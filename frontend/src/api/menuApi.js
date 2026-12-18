import axios from 'axios'

// Address of the Spring Boot backend
const API_BASE_URL = 'http://localhost:8080/api'

// Fetches menu items from GET /api/menu. Both filters are optional and can be combined:
//   category: only items in this category, e.g. "Pizza"
//   search:   only items whose name contains this text, e.g. "piz"
export async function getMenu(category, search) {
  const params = {}
  if (category) params.category = category
  if (search) params.search = search
  const response = await axios.get(`${API_BASE_URL}/menu`, { params })
  return response.data
}

// Adds a new item with POST /api/menu and returns the saved item (with its new id)
export async function addMenuItem(item) {
  const response = await axios.post(`${API_BASE_URL}/menu`, item)
  return response.data
}

// Updates an existing item with PUT /api/menu/{id} and returns the updated item
export async function updateMenuItem(id, item) {
  const response = await axios.put(`${API_BASE_URL}/menu/${id}`, item)
  return response.data
}

// Flips an item between available and sold out with PATCH /api/menu/{id}/availability
export async function toggleAvailability(id) {
  const response = await axios.patch(`${API_BASE_URL}/menu/${id}/availability`)
  return response.data
}

// Deletes an item with DELETE /api/menu/{id}
export async function deleteMenuItem(id) {
  await axios.delete(`${API_BASE_URL}/menu/${id}`)
}

// Turns an axios error into a message to show the user.
// The backend sends validation errors as {"error": "..."}.
export function getErrorMessage(error) {
  return error.response?.data?.error || 'Something went wrong. Is the backend running on port 8080?'
}
