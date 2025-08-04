import React, { useState, useEffect } from 'react';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  return (
    <div className="container">
      <h1>Welcome to Noticenest</h1>
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? '🌑 Dark' : '🌞 Light'} Mode
      </button>
      <p>Notifications help users stay informed, make timely decisions, and never miss important updates like offers, deadlines, or changes. In a digital product, real-time notices improve trust, engagement, and action.

      </p>
    </div>
  );
}

export default App;
