import React from 'react';
import '../styles/welcomescreen.css';

function WelcomeScreen() {
  return (
   <body>
    <div className="welcome-container">
      <div className="welcome-card">
        <h1 className="welcome-title">Welcome Back 🎉</h1>
        <p className="welcome-message">
          You’ve successfully logged in with Google. Enjoy your session!
        </p>
        <button
          className="welcome-button"
          onClick={() => (window.location.href = '/')}
        >
          Go to Home
        </button>
      </div>
    </div>
   </body>
  );
}

export default WelcomeScreen;
