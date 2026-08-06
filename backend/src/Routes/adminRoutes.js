const express = require("express");
const router = express.Router();

const verifyToken = require("../middlewares/VerifyToken");
const verifyAdmin = require("../middlewares/VerifyAdmin");

const adminController = require("../Controller/adminMovieController");


router.get(
  "/tmdb/search",
  verifyToken,
  verifyAdmin,
  adminController.searchTMDBMovies
);

router.get(
  "/tmdb/:tmdbId",
  verifyToken,
  verifyAdmin,
  adminController.getTMDBMovieDetails
);

router.get(
  "/dashboard",
  verifyToken,
  verifyAdmin,
  adminController.getDashboardStats
);

router.get(
  "/movies",
  verifyToken,
  verifyAdmin,
  adminController.getAllMovies
);

router.post(
  "/movies",
  verifyToken,
  verifyAdmin,
  adminController.addMovie
);

router.put(
  "/movies/:id",
  verifyToken,
  verifyAdmin,
  adminController.updateMovie
);

router.delete(
  "/movies/:id",
  verifyToken,
  verifyAdmin,
  adminController.deleteMovie
);

router.get(
  "/users",
  verifyToken,
  verifyAdmin,
  adminController.getAllUsers
);

module.exports = router;