import React from "react";
import { Link } from "react-router-dom";
import { AiOutlineWarning } from "react-icons/ai";

const ErrorPage = () => {
  return (
    <div className="error-container">
      <AiOutlineWarning className="error-icon" />
      <h1>Oops! Page Not Found</h1>
      <p>The page you’re looking for doesn’t exist or has been moved.</p>
      <Link to="/" className="error-link">
        Go Back Home
      </Link>
    </div>
  );
};

export default ErrorPage;
