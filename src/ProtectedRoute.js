import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');

  if (!token) {
    // If no token is found, redirect to the login page
    return <Navigate to="/pages/authentication/sign-in" />;
  }

  return children; // If a token exists, show the page
};

export default ProtectedRoute;