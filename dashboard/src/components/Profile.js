import React, { useState, useEffect } from "react";
import axios from "axios";

const Profile = () => {

  // State management
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch authenticated user details
  useEffect(() => {

    const fetchProfile = async () => {
      try {

        const response = await axios.get(
          "/api/auth/profile",
          { withCredentials: true }
        );

        if (response.data.success && response.data.user) {
          setUser(response.data.user);
        } else {
          setError("Unable to fetch profile");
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
            err.response?.data?.message ||
            "Unable to fetch profile"
          );

        }

      } finally {
        setLoading(false);
      }
    };

    fetchProfile();

  }, []);

  // Loading state
  if (loading) {
    return <p>Loading profile...</p>;
  }

  // Error state
  if (error || !user) {
    return <p className="loss">{error || "User not found"}</p>;
  }

  // Extract user details
  const { username, email, createdAt } = user;

  // Format username
  const formattedName = username
    ? username.charAt(0).toUpperCase() + username.slice(1)
    : "User";

  return (

    <div className="profile-page">

      <div className="profile-card">

        {/* Avatar */}
        <div className="profile-avatar">
          {username
            ? username.charAt(0).toUpperCase()
            : "U"}
        </div>

        {/* Username */}
        <h2>{formattedName}</h2>

        {/* Email */}
        <p className="profile-email">
          {email || "Email not available"}
        </p>

        {/* Account Information */}
        <div className="profile-info">

          <div>
            <p className="label">Account Type</p>
            <p>Demo Investor</p>
          </div>

          <div>
            <p className="label">Member Since</p>
            <p>
              {createdAt
                ? new Date(createdAt).getFullYear()
                : "N/A"}
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;