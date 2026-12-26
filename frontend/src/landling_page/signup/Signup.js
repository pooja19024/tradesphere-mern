import React, { useState } from "react";
import "./Signup.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// Signup Component
const Signup = () => {
  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  // UI State
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  // Handle Input Change
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      // Signup API Request
      await axios.post(
        "/api/auth/signup",
        formData,
        { withCredentials: true }
      );

      // Success Message
      setMessage("Signup successful! Please login.");
      setIsError(false);

      // Redirect to Login
      setTimeout(() => {
        navigate("/login", { replace: true });
      }, 1500);

    } catch (err) {
      // Error Handling
      setMessage(
        err.response?.data?.message || "Signup failed"
      );

      setIsError(true);
      setLoading(false);
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-box">

        <h2>Create your account</h2>

        <p className="sub-text">
          Start investing the smart way
        </p>

        <form onSubmit={handleSubmit}>

          {/* Username Input */}
          <input
            type="text"
            name="username"
            placeholder="Full Name"
            onChange={handleChange}
            required
          />

          {/* Email Input */}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            required
          />

          {/* Password Input */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          {/* Message Display */}
          {message && (
            <p className={isError ? "error-msg" : "success-msg"}>
              {message}
            </p>
          )}

          {/* Submit Button */}
          <button type="submit" disabled={loading}>
            {loading ? "Signing up..." : "Sign Up"}
          </button>

        </form>

        {/* Redirect to Login */}
        <p className="login-text">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            style={{ cursor: "pointer", color: "blue" }}
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
};

export default Signup;