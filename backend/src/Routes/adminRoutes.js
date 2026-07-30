const express = require("express");
const router = express.Router();

const verifyToken = require("../middlewares/VerifyToken");
const verifyAdmin = require("../middlewares/VerifyAdmin");

const adminController = require("../Controller/adminMovieController");

/* ==========================================
   TMDB Search
========================================== */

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

/* ==========================================
   Dashboard
========================================== */

router.get(
  "/dashboard",
  verifyToken,
  verifyAdmin,
  adminController.getDashboardStats
);

/* ==========================================
   Movie Management
========================================== */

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

/* ==========================================
   User Management
========================================== */

router.get(
  "/users",
  verifyToken,
  verifyAdmin,
  adminController.getAllUsers
);

module.exports = router;