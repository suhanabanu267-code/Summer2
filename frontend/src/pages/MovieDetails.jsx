import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  getMovieDetails,
  getMovieCredits,
  getMovieVideos,
  getSimilarMovies,
  getImageUrl,
} from "../services/tmdb";

import MovieCard from "../components/MovieCard";

import { useMovies } from "../context/MovieContext";

import {
  FaArrowLeft,
  FaClock,
  FaHeart,
  FaPlay,
  FaRegHeart,
  FaStar,
} from "react-icons/fa";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    movies,
    toggleFavorite,
    changeStatus,
    isDarkMode,
  } = useMovies();

  const [movie, setMovie] = useState(null);
  const [credits, setCredits] = useState({});
  const [videos, setVideos] = useState([]);
  const [similarMovies, setSimilarMovies] = useState([]);
  const [summary, setSummary] = useState("");
  const [summarizing, setSummarizing] = useState(false);

  useEffect(() => {
    loadMovie();
  }, [id]);

  const loadMovie = async () => {
    try {
      const [details, creditData, videoData, similarData] =
        await Promise.all([
          getMovieDetails(id),
          getMovieCredits(id),
          getMovieVideos(id),
          getSimilarMovies(id),
        ]);

      setMovie(details);
      setCredits(creditData);
      setVideos(videoData);
      setSimilarMovies(similarData);
    } catch (error) {
      console.log(error);
    }
  };

  if (!movie) {
    return (
      <div className="h-screen flex items-center justify-center text-xl">
        Loading Movie...
      </div>
    );
  }

  const handleSummarize = async () => {
    setSummarizing(true);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/movies/${id}/summarize`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setSummary(res.data.summary.replace(/\*\*/g, "").replace(/\*/g, ""));
    } catch (error) {
      console.log(error);
    } finally {
      setSummarizing(false);
    }
  };

  const savedMovie = movies.find((m) => m.tmdbId === Number(id));

  const director = credits.crew?.find(
    (person) => person.job === "Director"
  );

  const cast = credits.cast?.slice(0, 8) || [];

  const trailer = videos.find(
    (video) =>
      video.site === "YouTube" &&
      (video.type === "Trailer" || video.type === "Teaser")
  );

  const money = (value) => (value ? `$${value.toLocaleString()}` : "N/A");

  return (
    <div
      className={`min-h-screen ${
        isDarkMode ? "bg-[#111827]" : "bg-[#EEF4FF]"
      }`}
    >
      {/* Backdrop */}

      <div className="relative h-[450px]">
        <img
          src={getImageUrl(movie.backdrop_path, "original")}
          alt={movie.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/70" />

        <button
          onClick={() => navigate(-1)}
          className="absolute top-8 left-8 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg"
        >
          <FaArrowLeft />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-36 relative z-10">
        <div
          className={`rounded-3xl overflow-hidden shadow-2xl ${
            isDarkMode ? "bg-[#1F2937]" : "bg-white"
          }`}
        >
          <div className="grid md:grid-cols-3">
            {/* Poster */}

            <div className="p-8">
              <img
                src={getImageUrl(movie.poster_path)}
                alt={movie.title}
                className="rounded-3xl shadow-xl"
              />
            </div>

            {/* Movie Details */}

            <div className="md:col-span-2 p-8">
              <h1
                className={`text-5xl font-bold ${
                  isDarkMode ? "text-white" : "text-[#32256F]"
                }`}
              >
                {movie.title}
              </h1>

              <div className="flex flex-wrap gap-6 mt-6">
                <span className="flex items-center gap-2">
                  <FaStar className="text-yellow-500" />
                  {movie.vote_average?.toFixed(1)}
                </span>

                <span>📅 {movie.release_date}</span>

                <span className="flex items-center gap-2">
                  <FaClock />
                  {movie.runtime || "N/A"} min
                </span>
              </div>

              {/* Genres */}

              <div className="flex flex-wrap gap-3 mt-6">
                {movie.genres?.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-4 py-2 rounded-full bg-blue-100 text-blue-700"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>

              {/* Overview */}

              <p
                className={`mt-8 leading-8 ${
                  isDarkMode ? "text-gray-300" : "text-gray-700"
                }`}
              >
                {movie.overview}
              </p>

              {/* Information */}

              <div className="mt-8 space-y-3">
                <p>
                  <b>Director:</b> {director?.name || "Unknown"}
                </p>

                <p>
                  <b>Language:</b>{" "}
                  {movie.original_language?.toUpperCase()}
                </p>

                <p>
                  <b>Budget:</b> {money(movie.budget)}
                </p>

                <p>
                  <b>Revenue:</b> {money(movie.revenue)}
                </p>
              </div>

              {/* Actions */}

              <div className="flex flex-wrap gap-4 mt-10">
                <button
                  disabled={!savedMovie}
                  onClick={() => toggleFavorite(savedMovie.tmdbId)}
                  className="px-6 py-3 bg-red-500 text-white rounded-xl flex items-center gap-2 disabled:opacity-50"
                >
                  {savedMovie?.favorite ? <FaHeart /> : <FaRegHeart />}
                  Favorite
                </button>

                <button
                  disabled={!savedMovie}
                  onClick={() => changeStatus(savedMovie.tmdbId, "watchlist")}
                  className="px-6 py-3 bg-blue-500 text-white rounded-xl disabled:opacity-50"
                >
                  Watchlist
                </button>

                <button
                  disabled={!savedMovie}
                  onClick={() => changeStatus(savedMovie.tmdbId, "watching")}
                  className="px-6 py-3 bg-green-500 text-white rounded-xl disabled:opacity-50"
                >
                  Watching
                </button>

                {trailer && (
                  <a
                    href={`https://youtube.com/watch?v=${trailer.key}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 bg-purple-600 text-white rounded-xl flex items-center gap-2"
                  >
                    <FaPlay />
                    Trailer
                  </a>
                )}

                <button
                  disabled={!savedMovie || summarizing}
                  onClick={handleSummarize}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-xl disabled:opacity-50"
                >
                  {summarizing ? "Summarizing..." : "AI Summary"}
                </button>
              </div>

              {summary && (
                <div
                  className={`mt-6 p-5 rounded-2xl border-l-4 border-indigo-500 flex gap-3 ${
                    isDarkMode ? "bg-indigo-500/10" : "bg-indigo-50"
                  }`}
                >
                  <span className="text-2xl leading-none">✨</span>
                  <div>
                    <p
                      className={`text-xs font-bold uppercase tracking-wide mb-1 ${
                        isDarkMode ? "text-indigo-300" : "text-indigo-600"
                      }`}
                    >
                      AI Summary
                    </p>
                    <p
                      className={`italic leading-7 ${
                        isDarkMode ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      {summary}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Cast */}

        <div className="mt-14">
          <h2
            className={`text-3xl font-bold ${
              isDarkMode ? "text-white" : "text-[#32256F]"
            }`}
          >
            Cast
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
            {cast.map((actor) => (
              <div
                key={actor.id}
                className={`rounded-2xl overflow-hidden shadow-lg ${
                  isDarkMode ? "bg-[#1F2937]" : "bg-white"
                }`}
              >
                <img
                  src={getImageUrl(actor.profile_path)}
                  alt={actor.name}
                  className="h-64 w-full object-cover"
                />

                <div className="p-4">
                  <h3
                    className={`font-bold ${
                      isDarkMode ? "text-white" : "text-black"
                    }`}
                  >
                    {actor.name}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    {actor.character}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Similar Movies */}

        <div className="mt-16 pb-10">
          <h2
            className={`text-3xl font-bold ${
              isDarkMode ? "text-white" : "text-[#32256F]"
            }`}
          >
            Similar Movies
          </h2>

          <div className="flex gap-6 overflow-x-auto mt-8 pb-5">
            {similarMovies.slice(0, 10).map((item) => (
              <MovieCard
                key={item.id}
                movie={{
                  id: item.id,
                  tmdbId: item.id,
                  title: item.title,
                  name: item.title,
                  poster: getImageUrl(item.poster_path),
                  backdrop: getImageUrl(item.backdrop_path, "original"),
                  overview: item.overview,
                  desc: item.overview,
                  year: item.release_date?.split("-")[0] || "",
                  rating: item.vote_average?.toFixed(1) || "0",
                  genre: "Movie",
                  favorite: false,
                  status: null,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;