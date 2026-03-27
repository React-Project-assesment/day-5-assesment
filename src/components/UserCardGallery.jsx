import React, { use, Suspense } from 'react';
import UserCard from './UserCard';

// Function to fetch users from JSONPlaceholder API
function fetchUsers() {
  return fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json());
}

// Create a promise by calling fetchUsers() - this will be used by use() hook
// This promise is created once and reused for all renders
const usersPromise = fetchUsers();

// Component that displays the gallery content
function UserCardGalleryContent() {
  // use() hook unwraps the promise and returns the resolved data (users array)
  // If the promise is still pending, it throws and Suspense catches it
  const users = use(usersPromise);
  
  return (
    <div className="gallery-container">
      <h2>User Card Gallery</h2>
      <div className="gallery-grid">
        {/* Map through users array and render UserCard for each user */}
        {/* key prop is important for React list rendering optimization */}
        {users.map(user => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

// Main gallery component with Suspense boundary for loading state
function UserCardGallery() {
  return (
    <Suspense fallback={<div className="loading">Loading users...</div>}>
      {/* Suspense boundary catches promise rejections and shows fallback UI */}
      <UserCardGalleryContent />
    </Suspense>
  );
}

export default UserCardGallery;
