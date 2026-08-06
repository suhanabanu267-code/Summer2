const express = require("express");
const router = express.Router();

const movieController = require("../Controller/movieController");
const verifyToken = require("../middlewares/VerifyToken");


router.get("/", verifyToken, movieController.getAllMovies);


router.get("/:tmdbId", verifyToken, movieController.getMovieById);


router.post("/", verifyToken, movieController.createMovie);


router.patch("/:tmdbId", verifyToken, movieController.updateMovie);
router.post("/:tmdbId/summarize", verifyToken, movieController.summarizeMovie);

module.exports = router;