import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:3000/admin";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    tmdbId: "",
    title: "",
    name: "",
    poster: "",
    backdrop: "",
    overview: "",
    desc: "",
    year: "",
    rating: "",
    genre: "",
  });

  const headers = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  };

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    try {
      const res = await axios.get(
        `${API}/movies`,
        headers
      );

      setMovies(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const searchMovies = async () => {
    if (!search.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      setLoading(true);

      const res = await axios.get(
        `${API}/tmdb/search?query=${encodeURIComponent(search)}`,
        headers
      );

      setSearchResults(res.data);

    } catch (err) {
      console.log(err);

    } finally {
      setLoading(false);
    }
  };

  const addFromTMDB = async (movie) => {
    const body = {
      tmdbId: movie.id,
      title: movie.title,
      name: movie.title,
      poster: movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : "",
      backdrop: movie.backdrop_path
        ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
        : "",
      overview: movie.overview,
      desc: movie.overview,
      year: movie.release_date
        ? movie.release_date.substring(0, 4)
        : "",
      rating: movie.vote_average?.toString() || "0",
      genre: "Movie",
    };

    try {
      await axios.post(
        `${API}/movies`,
        body,
        headers
      );

      loadMovies();
      alert("Movie Added");

    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to add movie."
      );
    }
  };

  const editMovie = (movie) => {
    setEditingId(movie.id);
    setForm(movie);

    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth",
    });
  };

  const deleteMovie = async (id) => {
    if (!window.confirm("Delete this movie?")) return;

    try {
      await axios.delete(
        `${API}/movies/${id}`,
        headers
      );

      loadMovies();

    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const saveMovie = async () => {
    try {

      await axios.put(
        `${API}/movies/${editingId}`,
        form,
        headers
      );

      setEditingId(null);

      setForm({
        tmdbId: "",
        title: "",
        name: "",
        poster: "",
        backdrop: "",
        overview: "",
        desc: "",
        year: "",
        rating: "",
        genre: "",
      });

      loadMovies();

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="space-y-8">

      <h1 className="text-3xl font-bold">
        Movie Management
      </h1>

      {/* TMDB Search */}

      <div className="bg-white rounded-xl shadow p-6">

        <div className="flex gap-3">

          <input
            type="text"
            placeholder="Search TMDB Movie..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="flex-1 border rounded-lg p-3"
          />

          <button
            onClick={searchMovies}
            className="bg-blue-600 text-white px-6 rounded-lg"
          >
            Search
          </button>

        </div>

        {loading && (
          <p className="mt-4">
            Searching...
          </p>
        )}

        <div className="grid grid-cols-4 gap-5 mt-6">

          {searchResults.map((movie) => (

            <div
              key={movie.id}
              className="border rounded-xl overflow-hidden shadow-sm"
            >

              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                    : "https://dummyimage.com/300x450/cccccc/000000&text=No+Image"
                }
                alt={movie.title}
                className="w-full h-80 object-cover"
              />

              <div className="p-4">

                <h2 className="font-bold">
                  {movie.title}
                </h2>

                <p className="text-sm text-gray-500">
                  {movie.release_date?.substring(0,4)}
                </p>

                <button
                  onClick={() =>
                    addFromTMDB(movie)
                  }
                  className="bg-green-600 text-white w-full mt-4 py-2 rounded"
                >
                  Add Movie
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
            {/* Admin Movies */}

            <div className="bg-white rounded-xl shadow">

<div className="overflow-x-auto">

  <table className="w-full">

    <thead className="bg-gray-100">

      <tr>

        <th className="p-4 text-left">Poster</th>
        <th className="p-4 text-left">Title</th>
        <th className="p-4 text-left">Year</th>
        <th className="p-4 text-left">Rating</th>
        <th className="p-4 text-left">Genre</th>
        <th className="p-4 text-center">Actions</th>

      </tr>

    </thead>

    <tbody>

      {movies.length === 0 ? (

        <tr>

          <td
            colSpan="6"
            className="text-center p-8 text-gray-500"
          >
            No movies found.
          </td>

        </tr>

      ) : (

        movies.map((movie) => (

          <tr
            key={movie.id}
            className="border-t"
          >

            <td className="p-4">

              <img
                src={
                  movie.poster ||
                  "https://dummyimage.com/80x120/cccccc/000000&text=No+Image"
                }
                alt={movie.title}
                className="w-16 rounded"
              />

            </td>

            <td className="p-4 font-medium">
              {movie.title}
            </td>

            <td className="p-4">
              {movie.year}
            </td>

            <td className="p-4">
              {movie.rating}
            </td>

            <td className="p-4">
              {movie.genre}
            </td>

            <td className="p-4 text-center">

              <button
                onClick={() =>
                  editMovie(movie)
                }
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded mr-2"
              >
                Edit
              </button>

              <button
                onClick={() =>
                  deleteMovie(movie.id)
                }
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
              >
                Delete
              </button>

            </td>

          </tr>

        ))

      )}

    </tbody>

  </table>

</div>

</div>

{/* Edit Movie */}

{editingId && (

<div className="bg-white rounded-xl shadow p-6">

  <h2 className="text-2xl font-semibold mb-5">
    Edit Movie
  </h2>

  <div className="grid grid-cols-2 gap-4">

    <input
      name="title"
      value={form.title}
      onChange={handleChange}
      placeholder="Title"
      className="border rounded p-3"
    />

    <input
      name="year"
      value={form.year}
      onChange={handleChange}
      placeholder="Year"
      className="border rounded p-3"
    />

    <input
      name="rating"
      value={form.rating}
      onChange={handleChange}
      placeholder="Rating"
      className="border rounded p-3"
    />

    <input
      name="genre"
      value={form.genre}
      onChange={handleChange}
      placeholder="Genre"
      className="border rounded p-3"
    />

    <input
      name="poster"
      value={form.poster}
      onChange={handleChange}
      placeholder="Poster URL"
      className="border rounded p-3 col-span-2"
    />

  </div>

  <textarea
    rows="5"
    name="overview"
    value={form.overview}
    onChange={handleChange}
    placeholder="Overview"
    className="border rounded p-3 w-full mt-4"
  />

  <div className="flex gap-4 mt-5">

    <button
      onClick={saveMovie}
      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded"
    >
      Update Movie
    </button>

    <button
      onClick={() => {
        setEditingId(null);

        setForm({
          tmdbId: "",
          title: "",
          name: "",
          poster: "",
          backdrop: "",
          overview: "",
          desc: "",
          year: "",
          rating: "",
          genre: "",
        });
      }}
      className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded"
    >
      Cancel
    </button>

  </div>

</div>

)}

</div>
);
}

export default Movies;