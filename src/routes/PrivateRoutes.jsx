import React from 'react'
import useAuth from '../hooks/useAuth'
import { Navigate, useLocation } from 'react-router-dom'

function PrivateRoutes({ children }) {

  const { user, loading } = useAuth();
  const location = useLocation();   // ⭐ previous page track

  if (loading) {
    return <div>Loading...</div>;
  }

  // ❗ user না থাকলে login এ পাঠাবে এবং where-from সেট করবে
  if (!user) {
    return <Navigate 
        to="/login" 
        replace 
        state={{ from: location.pathname }} 
    />;
  }

  return children;
}

export default PrivateRoutes;
