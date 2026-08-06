require("dotenv").config();
const express = require("express");
const cors = require("cors");
const passport = require("passport");
require("./src/config/passport");

const connectDB = require("./src/config/db");

// Routes
const AuthRoutes = require("./src/Routes/AuthRoutes");
const movieRoutes = require("./src/Routes/movieRoutes");
const adminRoutes = require("./src/Routes/adminRoutes");
const catalogRoutes = require("./src/Routes/catalogRoutes");

// Middleware
const verifyToken = require("./src/middlewares/VerifyToken");

// Create Express App
const server = express();

const PORT = process.env.PORT || 3000;

server.set("trust proxy", 1);
/* ==========================================
   Middleware
========================================== */

server.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:5175",
      "http://localhost:5177",
      "https://soft-sprinkles-0f7cf4.netlify.app",
    ],
    credentials: true,
  })
);

server.use(express.json());
server.use(passport.initialize());

/* ==========================================
   Health Check
========================================== */

server.get("/", (req, res) => {
  res.status(200).json({
    message: "Movie Server is running",
  });
});

/* ==========================================
   Routes
========================================== */

// Authentication
server.use("/auth", AuthRoutes);

// Public Movie Catalog
server.use("/catalog", catalogRoutes);

// User Movie Preferences (Protected)
server.use("/movies", verifyToken, movieRoutes);

// Admin Routes (Protected inside routes)
server.use("/admin", adminRoutes);

/* ==========================================
   Start Server
========================================== */

connectDB()
  .then(() => {
    server.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ MongoDB Connection Failed:");
    console.error(error.message);
  });