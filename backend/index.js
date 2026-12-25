require("dotenv").config();

// ==================== IMPORTS ====================

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

// Database Models
const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");

// Authentication Middleware
const { verifyToken } = require("./middleware/AuthMiddleware");


// ==================== CONFIGURATION ====================

const app = express();

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

// Validate environment variables
if (!uri || !process.env.TOKEN_KEY) {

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
    methods: ["GET", "POST"],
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
    message: "TradeSphere Backend is running",
  });

});


// ==================== HOLDINGS API ====================

app.get("/allHoldings", verifyToken, async (req, res) => {

  try {

    const allHoldings = await HoldingsModel.find({
      userId: req.userId,
    });

    return res.status(200).json(allHoldings);

  } catch (error) {

    console.error("Holdings Error:", error.name);

    return res.status(500).json({
      message: "Unable to fetch holdings",
    });

  }
});


// ==================== POSITIONS API ====================

app.get("/allPositions", verifyToken, async (req, res) => {

  try {

    const allPositions = await PositionsModel.find({
      userId: req.userId,
    });

    return res.status(200).json(allPositions);

  } catch (error) {

    console.error("Positions Error:", error.name);

    return res.status(500).json({
      message: "Unable to fetch positions",
    });

  }
});


// ==================== NEW ORDER API ====================

app.post("/newOrder", verifyToken, async (req, res) => {

  try {

    const { name, qty, price, mode } = req.body || {};

    // Validate order details
    if (
      typeof name !== "string" ||
      !name.trim() ||
      !Number.isSafeInteger(qty) ||
      qty <= 0 ||
      typeof price !== "number" ||
      !Number.isFinite(price) ||
      price <= 0 ||
      !["BUY", "SELL"].includes(mode)
    ) {

      return res.status(400).json({
        message: "Invalid order details",
      });

    }

    // Create user-specific order
    const newOrder = new OrdersModel({
      userId: req.userId,
      name: name.trim(),
      qty,
      price,
      mode,
    });

    // Save order in MongoDB
    await newOrder.save();

    return res.status(201).json({
      message: "Order saved successfully",
      success: true,
    });

  } catch (error) {

    console.error("Order Error:", error.name);

    return res.status(500).json({
      message: "Unable to save order",
    });

  }
});


// ==================== ALL ORDERS API ====================

app.get("/allOrders", verifyToken, async (req, res) => {

  try {

    const allOrders = await OrdersModel.find({
      userId: req.userId,
    }).sort({ _id: -1 });

    return res.status(200).json(allOrders);

  } catch (error) {

    console.error("Orders Error:", error.name);

    return res.status(500).json({
      message: "Unable to fetch orders",
    });

  }
});


// ==================== 404 HANDLER ====================

app.use((req, res) => {

  return res.status(404).json({
    message: "API route not found",
  });

});


// ==================== DATABASE CONNECTION ====================

mongoose.connect(uri)

  .then(() => {

    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {

      console.log("App started on port " + PORT);

    });

  })

  .catch(() => {

    console.error("MongoDB connection failed");

    process.exit(1);

  });