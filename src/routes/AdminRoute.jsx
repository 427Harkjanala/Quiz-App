import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

function AdminRoute() {
  const user = useSelector((state) => state.auth.user);

  // Only allow access if user exists and is an admin
  return user && user.isAdmin ? <Outlet /> : <Navigate to="/login" />;
}

export default AdminRoute;
