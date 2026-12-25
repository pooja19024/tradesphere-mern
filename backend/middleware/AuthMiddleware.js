const jwt = require("jsonwebtoken");

module.exports.verifyToken = (req, res, next) => {

  // Get Authorization header
  const authHeader = req.headers.authorization;

  // Extract Bearer token
  const bearerToken = authHeader?.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : null;

  // Extract token from HttpOnly cookie
  const cookieToken = req.cookies?.token;

  // Support both authentication methods
  const token = bearerToken || cookieToken;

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
      process.env.TOKEN_KEY,
      { algorithms: ["HS256"] }
    );

    // Validate authenticated user ID
    if (
      typeof decoded.id !== "string" ||
      !/^[a-fA-F0-9]{24}$/.test(decoded.id)
    ) {
      return res.status(401).json({
        message: "Invalid user ID",
      });
    }

    // Store authenticated user ID
    req.userId = decoded.id;

    // Continue to next middleware or route
    next();

  } catch (error) {

    return res.status(401).json({
      message: "Invalid or expired token",
    });

  }
};