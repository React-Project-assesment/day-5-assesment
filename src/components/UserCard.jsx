// Import React Router hook for navigation
import { useNavigate } from 'react-router-dom'

// Helper function to generate user initials from their name
function getInitials(name) {
  // Split name by spaces, take first letter of each word, join them, and limit to 2 characters
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

// UserCard component displays a single user's information in a card format
function UserCard({ user }) {
  // Hook to programmatically navigate to different routes
  const navigate = useNavigate()

  // Generate initials for the user's avatar
  const initials = getInitials(user.name)

  // Calculate which color to use from the CSS variables (cycles through 8 colors)
  const colorIndex = user.id % 8
  const color = `var(--avatar-color-${colorIndex})`

  return (
    // Main card container - clickable to navigate to user profile
    <div className="card" onClick={() => navigate(`/user/${user.id}`)}>

      {/* Avatar circle with user's initials and assigned color */}
      <div className="avatar" style={{ backgroundColor: color }}>
        {initials}
      </div>

      {/* User's full name */}
      <p className="card-name">{user.name}</p>

      {/* User's email address */}
      <p className="card-email">{user.email}</p>

      {/* User's company name */}
      <p className="card-company">{user.company.name}</p>

      {/* Button for viewing profile (decorative, since whole card is clickable) */}
      <button className="view-btn">View Profile</button>

    </div>
  )
}

// Export the component as default
export default UserCard