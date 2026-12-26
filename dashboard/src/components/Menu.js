import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const Menu = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // State management
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  const [isProfileDropdownOpen, setIsProfileDropdownOpen] =
    useState(false);

  // Fetch authenticated user
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(
          "/api/auth/profile",
          { withCredentials: true }
        );

        setUsername(response.data.user?.username || "");

      } catch (error) {
        if (error.response?.status === 401) {
          window.location.replace(
            process.env.NODE_ENV === "production"
              ? "/login"
              : "http://localhost:3000/login"
          );
        } else {
          setError("Unable to fetch profile");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  // Format username
  const formattedName = loading
    ? "Loading..."
    : username
      ? username.charAt(0).toUpperCase() + username.slice(1)
      : "User";

  // Toggle profile dropdown
  const handleProfileClick = () => {
    setIsProfileDropdownOpen((prev) => !prev);
  };

  // Logout functionality
  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);
    setError("");

    try {
      await axios.post(
        "/api/auth/logout",
        {},
        { withCredentials: true }
      );

      localStorage.removeItem("token");
      localStorage.removeItem("username");
      localStorage.removeItem("email");

      window.location.replace(
        process.env.NODE_ENV === "production"
          ? "/login"
          : "http://localhost:3000/login"
      );

    } catch (error) {
      setError("Logout failed. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  // Navigation menu
  const menuItems = [
    { name: "Dashboard", path: "/" },
    { name: "Orders", path: "/orders" },
    { name: "Holdings", path: "/holdings" },
    { name: "Positions", path: "/positions" },
    { name: "Funds", path: "/funds" },
  ];

  return (
    <div className="menu-container">

      {/* Original TradeSphere Logo */}
      <Link
        to="/"
        style={{
          display: "flex",
          alignItems: "center",
          textDecoration: "none",
          flexShrink: 0,
        }}
      >
        <img
          src={`${process.env.PUBLIC_URL}/TradeSphereLogo.png`}
          alt="TradeSphere Logo"
          style={{
            width: "175px",
            height: "auto",
            objectFit: "contain",
          }}
        />
      </Link>

      {/* Navigation Section */}
      <div className="menus">
        <ul>
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link to={item.path}>
                <p
                  className={
                    location.pathname === item.path
                      ? "menu selected"
                      : "menu"
                  }
                >
                  {item.name}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <hr />

        {/* Profile Section */}
        <div
          className="profile"
          onClick={handleProfileClick}
          style={{
            position: "relative",
            cursor: "pointer",
          }}
        >
          {/* User Avatar */}
          <div className="avatar">
            {username
              ? username.charAt(0).toUpperCase()
              : "U"}
          </div>

          {/* Username */}
          <p className="username">
            {formattedName}
          </p>

          {/* Profile Dropdown */}
          {isProfileDropdownOpen && (
            <div
              className="profile-dropdown"
              onClick={(e) => e.stopPropagation()}
            >
              <p
                onClick={() => {
                  navigate("/profile");
                  setIsProfileDropdownOpen(false);
                }}
              >
                Profile
              </p>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
              >
                {loggingOut
                  ? "Logging out..."
                  : "Logout"}
              </button>
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <p className="loss">{error}</p>
        )}
      </div>
    </div>
  );
};

export default Menu;