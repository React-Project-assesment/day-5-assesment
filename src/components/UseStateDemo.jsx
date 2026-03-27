import React, { useState } from 'react';

// UseStateDemo component demonstrates React's useState hook for state management
function UseStateDemo() {
  // Initialize 'count' state variable with initial value of 0
  // setCount is the function to update the state
  const [count, setCount] = useState(0);

  // Function to increment the counter by 1
  const increment = () => {
    setCount(count + 1);
  };

  // Function to decrement the counter
  // Includes validation to prevent count from going below 0
  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  return (
    <form>
      <h1>Counter APP</h1>
      {/* Display current count value */}
      <h2>Counter: {count}</h2>
      {/* Button to increment count - calls increment function on click */}
      <button type="button" onClick={increment}>Increment</button>
      {/* Button to decrement count - calls decrement function on click */}
      <button type="button" onClick={decrement}>Decrement</button>
    </form>
  );
}

export default UseStateDemo;
