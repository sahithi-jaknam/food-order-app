import axios from 'axios'

// Address of the Spring Boot backend
const API_BASE_URL = 'http://localhost:8080/api'

// Fetches all menu items from GET /api/menu
export async function getMenu() {
  const response = await axios.get(`${API_BASE_URL}/menu`)
  return response.data
}
