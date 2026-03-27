import React from 'react';
import '../styles/UserCard.css';

// UserCard component receives 'user' object as prop and displays user information
function UserCard({ user }) {
  return (
    <div className="user-card">
      {/* Circular avatar with user initial */}
      <div className="avatar">{user.name.charAt(0)}</div>
      
      {/* User information section */}
      <div className="card-content">
        {/* User name */}
        <h3><strong>Name:</strong> {user.name}</h3>
        {/* Job title */}
        <p><strong>Job Title:</strong> Developer</p>
        {/* Department */}
        <p><strong>Department:</strong> Tech</p>
        {/* Office phone */}
        <p><strong>Office Phone:</strong> {user.phone}</p>
        {/* Mobile phone */}
        <p><strong>Mobile:</strong> {user.phone}</p>
        {/* Email */}
        <p><strong>Email:</strong> {user.email}</p>
      </div>
    </div>
  );
}

export default UserCard;
