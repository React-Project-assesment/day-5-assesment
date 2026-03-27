// Import React hooks for state management and side effects
import { useState, useEffect } from 'react'
// Import the UserCard component to display individual users
import UserCard from '../components/UserCard'

// Home component - displays the main user directory page
function Home() {
  // State for storing the list of users fetched from API
  const [users, setUsers] = useState([])
  // State for tracking loading status
  const [loading, setLoading] = useState(true)
  // State for storing any error messages
  const [error, setError] = useState('')

  // useEffect hook to fetch users when component mounts
  useEffect(() => {
    // Fetch users from JSONPlaceholder API
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => {
        // Check if response is successful
        if (!res.ok) throw new Error('Failed to fetch')
        return res.json()
      })
      .then(data => {
        // Update users state with fetched data
        setUsers(data)
        // Set loading to false
        setLoading(false)
      })
      .catch(err => {
        // Handle any errors during fetch
        setError(err.message)
        // Set loading to false
        setLoading(false)
      })
  }, []) // Empty dependency array means this runs only once on mount

  // Show loading message while fetching data
  if (loading) return <p className="loading">Loading users...</p>
  // Show error message if fetch failed
  if (error) return <p className="error">Error: {error}</p>

  return (
    <div className="page">
      {/* Page title */}
      <h1 className="page-title">Digital User Directory</h1>
      {/* Grid container for user cards */}
      <div className="grid">
        {/* Map through users array and render UserCard for each */}
        {users.map(user => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  )
}

// Export Home component as default
export default Home