const express = require("express");
const router = express.Router();

const AuthController = require("../Controller/AuthController");

// Register
router.post(
  "/register",
  AuthController.registerUser
);

// Login
router.post(
  "/login",
  AuthController.loginUser
);

module.exports = router;