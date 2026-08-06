require("dotenv").config();
const express = require("express");
const cors = require("cors");
const passport = require("passport");
require("./src/config/passport");

const connectDB = require("./src/config/db");

const AuthRoutes = require("./src/Routes/AuthRoutes");
const movieRoutes = require("./src/Routes/movieRoutes");
const adminRoutes = require("./src/Routes/adminRoutes");
const catalogRoutes = require("./src/Routes/catalogRoutes");

const verifyToken = require("./src/middlewares/VerifyToken");


const server = express();

const PORT = process.env.PORT || 3000;

server.set("trust proxy", 1);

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

server.get("/", (req, res) => {
  res.status(200).json({
    message: "Movie Server is running",
  });
});

server.use("/auth", AuthRoutes);

server.use("/catalog", catalogRoutes);


server.use("/movies", verifyToken, movieRoutes);


server.use("/admin", adminRoutes);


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