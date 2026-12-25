const jwt = require("jsonwebtoken");

module.exports.verifyToken = (req, res, next) => {

  const authHeader = req.headers.authorization;

  const token =
    (authHeader?.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : null) || req.cookies?.token;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized access",
    });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.TOKEN_KEY
    );

    req.userId = decoded.id;

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};