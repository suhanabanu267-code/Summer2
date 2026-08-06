const Movie = require("../Models/Movie");
const AdminMovie = require("../Models/AdminMovie");
const { generateContent } = require("../services/GeminiService");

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

exports.summarizeMovie = async (req, res) => {
  try {
    const movie = await Movie.findOne({
      userId: req.user.id,
      tmdbId: Number(req.params.tmdbId),
    });

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    const prompt = `
Summarize the following task for a project report:
- Title: ${movie.title}
- Description: ${movie.overview}
- Status: ${movie.status === "watching" ? "In Progress" : "Pending"}

Please provide a professional 1-sentence summary of this task.
`;

    const response = await generateContent(prompt);
    res.json({ summary: response });
  } catch (error) {
    console.log({ error: error.message });
    res.status(500).json({ error: "Failed to summarize task" });
  }
};