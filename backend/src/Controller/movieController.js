const Movie = require("../Models/Movie");
const AdminMovie = require("../Models/AdminMovie");

/* ==========================================
   PUBLIC MOVIE CATALOG
========================================== */

exports.getMovieCatalog = async (req, res) => {
  try {
    const movies = await AdminMovie.find().sort({
      createdAt: -1,
    });

    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({
      message: "Failed to load movie catalog.",
      error: error.message,
    });
  }
};

/* ==========================================
   GET ALL USER MOVIE PREFERENCES
========================================== */

exports.getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find({
      userId: req.user.id,
    });

    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

/* ==========================================
   GET ONE USER MOVIE PREFERENCE
========================================== */

exports.getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findOne({
      userId: req.user.id,
      tmdbId: Number(req.params.tmdbId),
    });

    if (!movie) {
      return res.status(404).json({
        message: "Movie not found",
      });
    }

    res.status(200).json(movie);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

/* ==========================================
   CREATE USER MOVIE PREFERENCE
========================================== */

exports.createMovie = async (req, res) => {
  try {
    const { tmdbId } = req.body;

    let movie = await Movie.findOne({
      userId: req.user.id,
      tmdbId,
    });

    if (movie) {
      return res.status(200).json(movie);
    }

    const adminMovie = await AdminMovie.findOne({
      tmdbId,
    });

    movie = await Movie.create({
      userId: req.user.id,

      tmdbId,

      title: req.body.title || adminMovie?.title || "",

      name: req.body.name || adminMovie?.name || "",

      poster: req.body.poster || adminMovie?.poster || "",

      backdrop: req.body.backdrop || adminMovie?.backdrop || "",

      overview: req.body.overview || adminMovie?.overview || "",

      desc: req.body.desc || adminMovie?.desc || "",

      year: req.body.year || adminMovie?.year || "",

      rating: req.body.rating || adminMovie?.rating || "0",

      genre: req.body.genre || adminMovie?.genre || "Movie",

      favorite: req.body.favorite || false,

      status: req.body.status || "watchlist",
    });

    res.status(201).json(movie);
  } catch (error) {
    res.status(400).json({
      error: error.message,
    });
  }
};

/* ==========================================
   UPDATE USER MOVIE PREFERENCE
========================================== */

exports.updateMovie = async (req, res) => {
  try {
    const movie = await Movie.findOneAndUpdate(
      {
        userId: req.user.id,
        tmdbId: Number(req.params.tmdbId),
      },
      req.body,
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    res.status(200).json(movie);
  } catch (error) {
    res.status(400).json({
      error: error.message,
    });
  }
};

/* ==========================================
   DELETE USER MOVIE PREFERENCE
========================================== */

exports.deleteMovie = async (req, res) => {
  try {
    await Movie.findOneAndDelete({
      userId: req.user.id,
      tmdbId: Number(req.params.tmdbId),
    });

    res.status(200).json({
      message: "Movie removed successfully.",
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};