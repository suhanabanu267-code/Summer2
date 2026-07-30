const AdminMovie = require("../Models/AdminMovie");

exports.getCatalog = async (req, res) => {
  try {
    const movies = await AdminMovie.find().sort({
      createdAt: -1,
    });

    res.status(200).json(movies);

  } catch (error) {
    res.status(500).json({
      message: "Failed to load catalog.",
      error: error.message,
    });
  }
};

exports.getMovie = async (req, res) => {
  try {
    const movie = await AdminMovie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({
        message: "Movie not found.",
      });
    }

    res.status(200).json(movie);

  } catch (error) {
    res.status(500).json({
      message: "Failed to load movie.",
      error: error.message,
    });
  }
};