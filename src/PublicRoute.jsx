import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '../components/features/auth/authSlice';

const PublicRoute = () => {
  const user = useSelector(selectCurrentUser);
  console.log(user);
  

  if (user) {
    return <Navigate to="/connect" replace />;
  }
  return <Outlet />;
};

export default PublicRoute;