import React from "react";
import { Navigate } from "react-router-dom";

// Example: check if user is logged in via token
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token"); // or use Context/Redux

  if (!token) {
    // If not logged in, redirect to login
    return <Navigate to="/login" replace />;
  }

  // If logged in, render the protected component
  return children;
};

export default PrivateRoute;
