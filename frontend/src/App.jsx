import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MenuPage from './pages/MenuPage'
import './App.css'

// Sets up the pages of the app. Add new pages as new <Route> entries.
function App() {
  return (
    <BrowserRouter>
      <main className="container">
        <Routes>
          <Route path="/" element={<MenuPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
