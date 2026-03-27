// Import React Router components for client-side routing
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import UserProfile from './pages/UserProfile'

function App() {
  return (
    // Fragment to wrap multiple elements without adding extra DOM nodes
    <>
      {/* BrowserRouter enables client-side routing */}
      <BrowserRouter>
        {/* Navigation bar displayed on all pages */}
        <nav className="navbar">User Directory</nav>

        {/* Routes container - defines which component to render for each path */}
        <Routes>
          {/* Route for home page - displays user directory */}
          <Route path="/" element={<Home />} />
          {/* Route for user profile page - :id is a URL parameter */}
          <Route path="/user/:id" element={<UserProfile />} />
        </Routes>

      </BrowserRouter>
    </>
  )
}

// Export App component as default
export default App
