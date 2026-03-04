import React from 'react';
import { useNavigate } from 'react-router-dom';

function Welcome() {
  const navigate = useNavigate();
  const username = localStorage.getItem('currentUsername') || 'User';

  const handleLogout = () => {
    localStorage.removeItem('currentUsername');
    navigate('/');
  };

  return (
    <div className="page">
      <div className="card">
        <h1>Welcome, {username}!</h1>
        <button type="button" onClick={handleLogout}>
          Back to Login
        </button>
      </div>
    </div>
  );
}

export default Welcome;
