// Import useState hook for state management
import { useState } from 'react'
import './App.css'
// Import components
import UseStateDemo from './components/UseStateDemo'
import UserCardGallery from './components/UserCardGallery'

// Main App component
function App() {
  // State for counter (currently unused in rendered output)
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <UseStateDemo/> */}
      {/* UserCardGallery displays user data fetched from API */}
      <UserCardGallery/>
    </>
  )
}

export default App
