import React, { useEffect, useState } from "react";

const ProtectedRoute = ({ children }) => {

  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {

    const verifyUser = async () => {
      try {
        const response = await fetch(
          "http://localhost:4000/api/auth/profile",
          {
            credentials: "include",
          }
        );

        const data = await response.json();

        if (response.ok && data.success) {
          setIsAuthenticated(true);
        } else {
          window.location.replace("http://localhost:3000/login");
        }

      } catch (error) {
        console.error("Authentication error:", error);
        window.location.replace("http://localhost:3000/login");

      } finally {
        setLoading(false);
      }
    };

    verifyUser();

  }, []);

  if (loading) {
    return <h3>Verifying authentication...</h3>;
  }

  return isAuthenticated ? children : null;
};

export default ProtectedRoute;