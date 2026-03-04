import React, { useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '../components/features/auth/authSlice';
import { FiMenu } from 'react-icons/fi';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import '../index.css';
import FeatureBlocks from '../components/FeatureBlocks';

const PrivateLayout = () => {
  const user = useSelector(selectCurrentUser);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="app-layout">
      <Navbar />

      <button 
        className="mobile-menu-btn" 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        <FiMenu size={24} />
      </button>

      <div 
        className={`mobile-overlay ${isSidebarOpen ? 'show' : ''}`}
        onClick={() => setIsSidebarOpen(false)}
      />

      <div className="layout-row">
        <Sidebar 
          isOpen={isSidebarOpen} 
          closeSidebar={() => setIsSidebarOpen(false)} 
        />

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default PrivateLayout;