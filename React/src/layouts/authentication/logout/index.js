import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "context/auth-context";

const Logout = () => {
  const { logout } = useContext(AuthContext); // Access logout function from AuthContext
  const navigate = useNavigate(); // For React Router v6 (if using React Router v5, use useHistory)

  useEffect(() => {
    // Trigger logout
    logout();

    // Redirect user to the login page after logout
    navigate("/authentication/sign-in"); // Change this to wherever you want to redirect after logout
  }, [logout, navigate]);

  return null;
};

export default Logout;
