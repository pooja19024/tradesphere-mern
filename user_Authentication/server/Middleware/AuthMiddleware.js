const jwt = require("jsonwebtoken");

module.exports.verifyToken = (req, res, next) => {

  // Get token from cookies
  const token = req.cookies.token;

  // Check if token exists
  if (!token) {
    return res.status(401).json({
      message: "Unauthorized access",
    });
  }

  try {

    // Verify JWT token
    const decoded = jwt.verify(
      token,
      process.env.TOKEN_KEY
    );

    // Store authenticated user ID
    req.userId = decoded.id;

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};