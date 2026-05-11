import React from 'react';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * ProtectedRoute Component
 * 
 * This component wraps routes that require authentication.
 * When you refresh the page:
 * - If there's a valid token in localStorage → Show the protected page
 * - If there's NO token → Redirect to landing page (/)
 */
const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const token = localStorage.getItem('token');

  // If no token exists, redirect to landing page
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // If token exists, show the protected component
  return <>{children}</>;
};

export default ProtectedRoute;
