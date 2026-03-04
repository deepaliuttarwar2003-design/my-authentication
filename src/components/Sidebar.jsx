import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {FiHome, FiGrid, FiLayers, FiCpu, FiX } from 'react-icons/fi';

const Sidebar = ({ isOpen, closeSidebar }) => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  if (location.pathname === '/' || location.pathname === '/connect') {
    return null;
  }

  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 className="menu-label">Menu</h3>
        <button 
          className="mobile-close-btn"
          onClick={closeSidebar}
          style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', display: isOpen ? 'block' : 'none' }}
        >
          <FiX size={24} />
        </button>
      </div>

      <div className="sidebar-menu">
        <Link to="/home" className={`sidebar-item ${isActive('/home') ? 'active' : ''}`} onClick={closeSidebar}>
        <FiHome className="sidebar-icon" />
        <span>Home</span>
       </Link>

        <Link to="/dashboard" className={`sidebar-item ${isActive('/dashboard') ? 'active' : ''}`} onClick={closeSidebar}>
          <FiGrid className="sidebar-icon" />
          <span>Dashboard</span>
        </Link>

        <Link to="/leads" className={`sidebar-item ${isActive('/leads') ? 'active' : ''}`} onClick={closeSidebar}>
          <FiLayers className="sidebar-icon" />
          <span>Leads</span>
        </Link>

        <Link to="/automation" className={`sidebar-item ${isActive('/automation') ? 'active' : ''}`} onClick={closeSidebar}>
          <FiCpu className="sidebar-icon" />
          <span>Automation </span>
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;