// Import React hooks for state management and side effects
import { useState, useEffect } from 'react'
// Import React Router hooks for URL parameters and navigation
import { useParams, useNavigate } from 'react-router-dom'

// Helper function to generate user initials from their name
function getInitials(name) {
  // Split name by spaces, take first letter of each word, join them, and limit to 2 characters
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

// UserProfile component - displays detailed information for a single user
function UserProfile() {
  // Extract the user ID from the URL parameters (e.g., /user/1)
  const { id } = useParams()
  // Hook for programmatic navigation
  const navigate = useNavigate()

  // State for storing the user data
  const [user, setUser] = useState(null)
  // State for tracking loading status
  const [loading, setLoading] = useState(true)
  // State for storing any error messages
  const [error, setError] = useState('')

  // useEffect hook to fetch user data when component mounts or id changes
  useEffect(() => {
    // Fetch specific user data from JSONPlaceholder API using the ID from URL
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => {
        // Check if response is successful
        if (!res.ok) throw new Error('User not found')
        return res.json()
      })
      .then(data => {
        // Update user state with fetched data
        setUser(data)
        // Set loading to false
        setLoading(false)
      })
      .catch(err => {
        // Handle any errors during fetch
        setError(err.message)
        // Set loading to false
        setLoading(false)
      })
  }, [id]) // Dependency array includes id - refetches when id changes

  // Show loading message while fetching data
  if (loading) return <p className="loading">Loading profile...</p>
  // Show error message if fetch failed
  if (error) return <p className="error">Error: {error}</p>

  // Generate initials for the user's avatar
  const initials = getInitials(user.name)
  // Calculate which color to use from the CSS variables (cycles through 8 colors)
  const colorIndex = user.id % 8
  const color = `var(--avatar-color-${colorIndex})`

  return (
    <div className="page">
      {/* Back button to return to the user directory */}
      <button className="back-btn" onClick={() => navigate('/')}>
        ← Back to Directory
      </button>

      {/* Main profile card container */}
      <div className="profile-card">
        {/* Avatar circle with user's initials and assigned color */}
        <div className="profile-avatar" style={{ backgroundColor: color }}>
          {initials}
        </div>

        {/* User's full name */}
        <p className="profile-name">{user.name}</p>
        {/* User's username with @ symbol */}
        <p className="profile-username">@{user.username}</p>

        {/* Contact Information Section */}
        <div className="profile-section">
          <h3>Contact</h3>
          <p className="profile-row"><span>Email:</span> {user.email}</p>
          <p className="profile-row"><span>Phone:</span> {user.phone}</p>
          <p className="profile-row"><span>Website:</span> {user.website}</p>
        </div>

        {/* Address Information Section */}
        <div className="profile-section">
          <h3>Address</h3>
          <p className="profile-row">
            <span>City:</span> {user.address.city}, {user.address.zipcode}
          </p>
          <p className="profile-row">
            <span>Street:</span> {user.address.street}, {user.address.suite}
          </p>
        </div>

        {/* Company Information Section */}
        <div className="profile-section">
          <h3>Company</h3>
          <p className="profile-row"><span>Name:</span> {user.company.name}</p>
          <p className="profile-row"><span>Catch Phrase:</span> {user.company.catchPhrase}</p>
        </div>

      </div>
    </div>
  )
}


export default UserProfile