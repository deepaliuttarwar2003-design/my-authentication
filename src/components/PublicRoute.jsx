import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '../components/features/auth/authSlice';

const PublicRoute = () => {
  const user = useSelector(selectCurrentUser);

  if (user) {
    // return <Navigate to="/profile" replace />;
  }
  return <Outlet />;
};

export default PublicRoute;