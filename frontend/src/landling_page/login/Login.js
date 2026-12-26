import React, { useState } from "react";
import axios from "axios";
import "./Login.css";

// Login Component
const Login = () => {

  // Form State
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Message State
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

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

    try {

      // Login API Call with HttpOnly Cookie
      await axios.post(
        "/api/auth/login",
        formData,
        { withCredentials: true }
      );

      // Success Message
      setMessage("Login Successful");
      setIsError(false);

      // Redirect to Dashboard
      // Redirect to Dashboard
      setTimeout(() => {
        window.location.href =
          process.env.NODE_ENV === "production"
            ? "/dashboard/"
            : "http://localhost:3001/";
      }, 1000);

    } catch (err) {

      // Error Handling
      setMessage(
        err.response?.data?.message || "Login failed"
      );

      setIsError(true);
    }
  };

  return (
    <div className="login-container">

      <div className="login-box">

        {/* Heading */}
        <h2>Welcome Back</h2>
        <p className="sub-text">
          Login to continue trading
        </p>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>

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

          {/* Submit Button */}
          <button type="submit">Login</button>

          {/* Message Display */}
          {message && (
            <p className={isError ? "error-msg" : "success-msg"}>
              {message}
            </p>
          )}

        </form>

        {/* Redirect to Signup */}
        <p className="signup-text">
          Don’t have an account?{" "}
          <span onClick={() => (window.location.href = "/signup")}>
            Sign up
          </span>
        </p>

      </div>
    </div>
  );
};

export default Login;