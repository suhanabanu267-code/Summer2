import { useNavigate } from "react-router-dom";
import {
  FaHeart,
  FaRegHeart,
  FaStar,
  FaVideo,
} from "react-icons/fa";

import { useMovies } from "../context/MovieContext";
import { useAuth } from "../context/AuthContext";
import { useUI } from "../context/UIContext";

function MovieCard({ movie }) {
  const navigate = useNavigate();

  const {
    toggleFavorite,
    changeStatus,
    isDarkMode,
  } = useMovies();

  const { currentUser } = useAuth();
  const { openLoginPopup } = useUI();

  const movieId = movie.tmdbId;

  const title =
    movie.title ||
    movie.name ||
    "Unknown Movie";

  const poster =
    movie.poster ||
    (movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : "https://dummyimage.com/400x600/d1d5db/000000&text=No+Image");

  const year =
    movie.year ||
    movie.release_date?.split("-")[0] ||
    "N/A";

  const rating =
    movie.rating ||
    movie.vote_average?.toFixed(1) ||
    "N/A";

  const description =
    movie.overview ||
    movie.desc ||
    "No description available.";

  const genre =
    movie.genre ||
    (movie.genres
      ? movie.genres.map((g) => g.name).join(", ")
      : "Movie");

  const requireLogin = (callback) => {
    if (!currentUser) {
      openLoginPopup();
      return;
    }

    callback();
  };

  const handleFavorite = (e) => {
    e.stopPropagation();

    requireLogin(() => {
      toggleFavorite(movieId);
    });
  };

  const handleWatchlist = (e) => {
    e.stopPropagation();

    requireLogin(() => {
      changeStatus(movieId, "watchlist");
    });
  };

  const handleWatching = (e) => {
    e.stopPropagation();

    requireLogin(() => {
      changeStatus(movieId, "watching");
    });
  };

  return (
    <div
      onClick={() => navigate(`/movie/${movieId}`)}
      className={`w-[340px] rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
        isDarkMode
          ? "bg-white/10 backdrop-blur-xl border border-white/10"
          : "bg-white/60 backdrop-blur-xl border border-white/40 shadow-xl"
      }`}
    >
      {/* Poster */}

      <div className="relative h-56 overflow-hidden">
        <img
          src={poster}
          alt={title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src =
              "https://dummyimage.com/400x600/d1d5db/000000&text=No+Image";
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent" />

        {movie.status && (
          <span
            className={`absolute top-4 left-4 px-4 py-2 rounded-full text-xs font-semibold text-white ${
              movie.status === "watching"
                ? "bg-green-600"
                : "bg-blue-600"
            }`}
          >
            {movie.status === "watching"
              ? "Watching"
              : "Watchlist"}
          </span>
        )}

        <button
          onClick={handleFavorite}
          className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/80 flex items-center justify-center shadow-lg hover:scale-110 transition"
        >
          {movie.favorite ? (
            <FaHeart className="text-red-500" />
          ) : (
            <FaRegHeart className="text-gray-700" />
          )}
        </button>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start gap-3">
          <h2
            className={`text-xl font-bold line-clamp-1 ${
              isDarkMode
                ? "text-white"
                : "text-[#32256F]"
            }`}
          >
            {title}
          </h2>

          <span className="text-sm text-gray-400">
            {year}
          </span>
        </div>
        <div className="flex justify-between items-center mt-4">
          <span className="px-4 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-medium">
            {genre}
          </span>

          <div className="flex items-center gap-2">
            <FaStar className="text-yellow-500" />

            <span
              className={`font-semibold ${
                isDarkMode
                  ? "text-white"
                  : "text-gray-700"
              }`}
            >
              {rating}
            </span>
          </div>
        </div>

        <p
          className={`mt-4 text-sm line-clamp-3 ${
            isDarkMode
              ? "text-gray-300"
              : "text-gray-600"
          }`}
        >
          {description}
        </p>

        <div
          className={`flex items-center gap-2 mt-4 text-sm ${
            isDarkMode
              ? "text-gray-400"
              : "text-gray-500"
          }`}
        >
          <FaVideo />
          <span>TMDB Movie</span>
        </div>

        <hr
          className={`my-5 ${
            isDarkMode
              ? "border-gray-700"
              : "border-gray-200"
          }`}
        />

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleWatchlist}
            className={`py-3 rounded-xl font-medium transition ${
              movie.status === "watchlist"
                ? "bg-blue-600 text-white"
                : isDarkMode
                ? "bg-gray-700 text-white hover:bg-gray-600"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Watchlist
          </button>

          <button
            onClick={handleWatching}
            className={`py-3 rounded-xl font-medium transition ${
              movie.status === "watching"
                ? "bg-green-600 text-white"
                : isDarkMode
                ? "bg-gray-700 text-white hover:bg-gray-600"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Watching
          </button>
        </div>

        <div className="flex justify-center mt-6">
          <span
            className={`px-5 py-2 rounded-full text-sm font-medium ${
              isDarkMode
                ? "bg-[#263449] text-white"
                : "bg-[#EEF4FF] text-[#473D97]"
            }`}
          >
            Powered by TMDB
          </span>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;