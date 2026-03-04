import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/FLOWTICA_clean.png';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const navStyle = {
    background: 'linear-gradient(90deg, #b8b6d1 0%, #611dd7 100%)',
    width: '100%',
    padding: '0.8rem 1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    position: 'fixed',
    top: 0,
    left: 0,
    zIndex: 1000,
    boxSizing: 'border-box'
  };

  const logoStyle = {
    height: '160px',
    width: 'auto',
    display: 'block'
  };

  const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    fontWeight: '500',
    marginLeft: '25px',
    cursor: 'pointer',
    fontSize: '1rem',
    opacity: 0.9,
    transition: 'opacity 0.2s'
  };

  return (
    <nav style={navStyle}>
      <Link to="/">
        <img 
          src={logo} 
          alt="Flowtica Logo" 
          style={logoStyle} 
        />
      </Link>

      <div style={{ display: 'flex', alignItems: 'center' }}>
        {user ? (
          <>
            <Link to="/profile" style={linkStyle}>Profile</Link>
            <span onClick={handleLogout} style={linkStyle}>Logout</span>
          </>
        ) : (
          <>
            <Link to="/login" style={linkStyle}>Login</Link>
            <Link to="/register" style={linkStyle}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;