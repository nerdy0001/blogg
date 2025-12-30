import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear authentication data
    localStorage.removeItem("token"); // if you store JWT in localStorage
    sessionStorage.removeItem("token"); // if you use sessionStorage

    // Optionally clear user info
    localStorage.removeItem("user");

    // Redirect to login page
    navigate("/login");
  }, [navigate]);

  return (
    <div className="logout">
      <h2>You have been logged out.</h2>
      <p>Redirecting to login...</p>
    </div>
  );
};

export default Logout;
