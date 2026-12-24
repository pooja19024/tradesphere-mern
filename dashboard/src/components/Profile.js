import React, { useState, useEffect } from "react";

const Profile = () => {

  // Store authenticated user details
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch user details from backend
  useEffect(() => {

    const fetchProfile = async () => {
      try {
        const response = await fetch(
          "http://localhost:4000/api/auth/profile",
          {
            credentials: "include",
          }
        );

        const data = await response.json();

        if (response.ok && data.success) {
          setUser(data.user);
        } else {
          setError("Unable to fetch profile");
        }

      } catch (error) {
        console.error("Profile Error:", error);
        setError("Something went wrong");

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
    return <p>{error || "User not found"}</p>;
  }

  // Extract authenticated user details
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
          {username ? username.charAt(0).toUpperCase() : "U"}
        </div>

        {/* Name */}
        <h2>{formattedName}</h2>

        {/* Email */}
        <p className="profile-email">
          {email || "Email not available"}
        </p>

        {/* Info Section */}
        <div className="profile-info">
          <div>
            <p className="label">Account Type</p>
            <p>Investor</p>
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