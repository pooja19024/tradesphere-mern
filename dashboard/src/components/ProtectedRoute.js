import React, { useEffect, useState } from "react";
import axios from "axios";

const ProtectedRoute = ({ children }) => {

  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");

  // Verify authenticated user
  useEffect(() => {

    const verifyUser = async () => {
      try {

        const response = await axios.get(
          "/api/auth/profile",
          { withCredentials: true }
        );

        if (response.data.success && response.data.user) {

          setIsAuthenticated(true);

        } else {

          setError("Unable to verify authentication");

        }

      } catch (err) {

        if (err.response?.status === 401) {

          window.location.replace(
            process.env.NODE_ENV === "production"
              ? "/login"
              : "http://localhost:3000/login"
          );

        } else {

          setError(
            "Unable to connect to the authentication server"
          );

        }

      } finally {
        setLoading(false);
      }
    };

    verifyUser();

  }, []);

  // Loading state
  if (loading) {
    return <h3>Verifying authentication...</h3>;
  }

  // Error state
  if (error) {
    return <p className="loss">{error}</p>;
  }

  // Render protected content
  return isAuthenticated ? children : null;
};

export default ProtectedRoute;