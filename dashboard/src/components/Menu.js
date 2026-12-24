import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const Menu = () => {

  const navigate = useNavigate();
  const location = useLocation();

  // User state
  const [username, setUsername] = useState("");

  // Profile dropdown state
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] =
    useState(false);

  // Fetch authenticated user from backend
  useEffect(() => {

    const fetchUser = async () => {
      try {
        const res = await axios.get(
          "http://localhost:4000/api/auth/profile",
          { withCredentials: true }
        );

        setUsername(res.data.user.username);

      } catch (error) {
        console.log("Error fetching user:", error);
      }
    };

    fetchUser();

  }, []);

  // Format username
  const formattedName = username
    ? username.charAt(0).toUpperCase() + username.slice(1)
    : "User";

  // Toggle profile dropdown
  const handleProfileClick = () => {
    setIsProfileDropdownOpen((prev) => !prev);
  };

  // Logout functionality
  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:4000/api/auth/logout",
        {},
        { withCredentials: true }
      );

      localStorage.removeItem("token");
      localStorage.removeItem("username");
      localStorage.removeItem("email");

      window.location.replace("http://localhost:3000/login");

    } catch (error) {
      console.log("Logout error:", error);
      alert("Logout failed. Please try again.");
    }
  };

  // CSS classes for active menu
  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">

      {/* Logo Section */}
      <img
        src="kite_logo.png"
        style={{ width: "50px" }}
        alt="logo"
      />

      <div className="menus">
        <ul>

          {/* Dashboard Navigation */}
          <li>
            <Link to="/">
              <p className={location.pathname === "/"
                ? activeMenuClass : menuClass}>
                Dashboard
              </p>
            </Link>
          </li>

          {/* Orders Navigation */}
          <li>
            <Link to="/orders">
              <p className={location.pathname === "/orders"
                ? activeMenuClass : menuClass}>
                Orders
              </p>
            </Link>
          </li>

          {/* Holdings Navigation */}
          <li>
            <Link to="/holdings">
              <p className={location.pathname === "/holdings"
                ? activeMenuClass : menuClass}>
                Holdings
              </p>
            </Link>
          </li>

          {/* Positions Navigation */}
          <li>
            <Link to="/positions">
              <p className={location.pathname === "/positions"
                ? activeMenuClass : menuClass}>
                Positions
              </p>
            </Link>
          </li>

          {/* Funds Navigation */}
          <li>
            <Link to="/funds">
              <p className={location.pathname === "/funds"
                ? activeMenuClass : menuClass}>
                Funds
              </p>
            </Link>
          </li>

        </ul>

        <hr />

        {/* Profile Section */}
        <div
          className="profile"
          onClick={handleProfileClick}
          style={{ position: "relative", cursor: "pointer" }}
        >

          {/* User Avatar */}
          <div className="avatar">
            {username ? username.charAt(0).toUpperCase() : "U"}
          </div>

          {/* Username */}
          <p className="username">{formattedName}</p>

          {/* Profile Dropdown */}
          {isProfileDropdownOpen && (
            <div
              className="profile-dropdown"
              onClick={(e) => e.stopPropagation()}
            >

              {/* Profile Navigation */}
              <p
                onClick={() => {
                  navigate("/profile");
                  setIsProfileDropdownOpen(false);
                }}
              >
                Profile
              </p>

              {/* Logout */}
              <p onClick={handleLogout}>
                Logout
              </p>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Menu;