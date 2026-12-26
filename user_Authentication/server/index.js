require("dotenv").config();

// ==================== IMPORTS ====================

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRoute = require("./Routes/AuthRoute");


// ==================== CONFIGURATION ====================

const app = express();

const PORT = process.env.PORT || 4000;
const MONGO_URL = process.env.MONGO_URL;

// Validate environment variables
if (!MONGO_URL || !process.env.TOKEN_KEY) {

  console.error("Required environment variables are missing");

  process.exit(1);
}

// Allowed frontend origins
const allowedOrigins = [

  ...(process.env.NODE_ENV !== "production"
    ? [
      "http://localhost:3000",
      "http://localhost:3001",
    ]
    : []),

  ...(process.env.CLIENT_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),

];


// ==================== MIDDLEWARE ====================

// CORS configuration
app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

// Parse incoming cookies
app.use(cookieParser());

// CSRF protection using Origin validation
app.use((req, res, next) => {

  const safeMethods = ["GET", "HEAD", "OPTIONS"];

  if (!safeMethods.includes(req.method)) {

    const origin = req.headers.origin;
    
    console.log("Request Origin:", origin);
    console.log("Allowed Origins:", allowedOrigins);

    if (!allowedOrigins.includes(origin)) {

      return res.status(403).json({
        message: "Request origin not allowed",
      });

    }
  }

  next();
});

// Parse JSON request body
app.use(express.json());


// ==================== HEALTH CHECK ====================

app.get("/", (req, res) => {

  return res.status(200).json({
    message: "TradeSphere Authentication Server is running",
  });

});


// ==================== AUTHENTICATION ROUTES ====================

app.use("/api/auth", authRoute);


// ==================== 404 HANDLER ====================

app.use((req, res) => {

  return res.status(404).json({
    message: "API route not found",
  });

});


// ==================== DATABASE CONNECTION ====================

mongoose.connect(MONGO_URL)

  .then(() => {

    console.log("MongoDB is connected successfully");

    app.listen(PORT, () => {

      console.log(`Server is listening on port ${PORT}`);

    });

  })

  .catch(() => {

    console.error("MongoDB connection failed");

    process.exit(1);

  });