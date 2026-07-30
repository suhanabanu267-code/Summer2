const axios = require("axios");

const BASE_URL = "https://api.themoviedb.org/3";

exports.searchMovies = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({
        message: "Search query is required.",
      });
    }

    const response = await axios.get(
      `${BASE_URL}/search/movie`,
      {
        params: {
          api_key: process.env.TMDB_API_KEY,
          query,
        },
      }
    );

    res.status(200).json(response.data.results);
  } catch (error) {
    res.status(500).json({
      message: "TMDB search failed.",
      error: error.message,
    });
  }
};