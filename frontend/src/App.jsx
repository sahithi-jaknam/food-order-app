import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MenuPage from './pages/MenuPage'
import AdminMenuPage from './pages/AdminMenuPage'
import './App.css'

// Sets up the pages of the app. Add new pages as new <Route> entries.
function App() {
  return (
    <BrowserRouter>
      <main className="container">
        <Routes>
          <Route path="/" element={<MenuPage />} />
          <Route path="/admin" element={<AdminMenuPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
