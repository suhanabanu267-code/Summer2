const express = require("express");
const router = express.Router();

const movieController = require("../Controller/movieController");
const verifyToken = require("../middlewares/VerifyToken");

// Get all movies of logged-in user
router.get("/", verifyToken, movieController.getAllMovies);

// Get single movie
router.get("/:tmdbId", verifyToken, movieController.getMovieById);

// Create movie preference
router.post("/", verifyToken, movieController.createMovie);

// Update movie preference
router.patch("/:tmdbId", verifyToken, movieController.updateMovie);

module.exports = router;