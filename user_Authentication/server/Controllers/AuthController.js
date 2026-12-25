const User = require("../Models/UserModel");
const bcrypt = require("bcryptjs");

// Import JWT token function
const { createSecretToken } = require("../util/SecretToken");

// Check whether application is running in production
const isProduction = process.env.NODE_ENV === "production";


// ==================== SIGNUP ====================

module.exports.Signup = async (req, res) => {
  try {
    let { email, password, username } = req.body || {};

    // Validate user input
    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      typeof username !== "string" ||
      !email.trim() ||
      !password.trim() ||
      !username.trim()
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Normalize and clean user input
    email = email.trim().toLowerCase();
    password = password.trim();
    username = username.trim();

    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Hash password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user in database
    await User.create({
      email,
      username,
      password: hashedPassword,
    });

    // Send success response
    return res.status(201).json({
      message: "Signup successful",
      success: true,
    });

  } catch (error) {
    console.error("Signup Error:", error);

    return res.status(500).json({
      message: "Server error",
    });
  }
};


// ==================== LOGIN ====================

module.exports.Login = async (req, res) => {
  try {
    let { email, password } = req.body || {};

    // Validate user input
    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password.trim()
    ) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // Normalize input
    email = email.trim().toLowerCase();
    password = password.trim();

    // Find user by email
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    // Compare entered password with hashed password
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    // Generate JWT token after password verification
    const token = createSecretToken(user._id);

    // Store JWT in HttpOnly cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: isProduction,
      sameSite: "lax",
      path: "/",
      maxAge: 3 * 24 * 60 * 60 * 1000,
    });

    // Send success response
    return res.status(200).json({
      message: "Login successful",
      success: true,
      user: {
        username: user.username,
        email: user.email,
      },
    });

  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      message: "Server error",
    });
  }
};


// ==================== LOGOUT ====================

module.exports.Logout = (req, res) => {

  // Clear JWT authentication cookie
  res.clearCookie("token", {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
  });

  // Send logout success response
  return res.status(200).json({
    message: "Logout successful",
    success: true,
  });
};