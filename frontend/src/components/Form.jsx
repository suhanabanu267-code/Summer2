import { useState } from "react";
import { IoClose } from "react-icons/io5";
import { FaHeart } from "react-icons/fa";
import { useMovies } from "../context/MovieContext";

function Form({ onClose, movieToEdit }) {
  const { addMovie, updateMovie, isDarkMode } = useMovies();

  const isEditing = Boolean(movieToEdit);

  const [name, setName] = useState(movieToEdit?.name || "");
  const [desc, setDesc] = useState(movieToEdit?.desc || "");
  const [year, setYear] = useState(movieToEdit?.year || "");
  const [genre, setGenre] = useState(movieToEdit?.genre || "");
  const [director, setDirector] = useState(movieToEdit?.director || "");
  const [rating, setRating] = useState(movieToEdit?.rating || "");
  const [poster, setPoster] = useState(movieToEdit?.poster || "");
  const [status, setStatus] = useState(
    movieToEdit?.status || "watchlist"
  );
  const [favorite, setFavorite] = useState(
    movieToEdit?.favorite || false
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !desc) {
      alert("Please fill all required fields.");
      return;
    }

    const movieData = {
      name,
      desc,
      year,
      genre,
      director,
      rating,
      poster,
      status,
      favorite,
    };

    if (isEditing) {
      await updateMovie(movieToEdit.id, movieData);
    } else {
      await addMovie(movieData);
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-md flex justify-center items-center z-50">

      <form
        onSubmit={handleSubmit}
        className={`relative w-[620px] max-h-[90vh] overflow-y-auto rounded-3xl p-7 shadow-2xl transition-all duration-300 ${
          isDarkMode ? "bg-[#1F2937]" : "bg-white"
        }`}
      >
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          className={`absolute top-5 right-5 text-3xl ${
            isDarkMode
              ? "text-gray-300 hover:text-red-400"
              : "text-gray-400 hover:text-red-500"
          }`}
        >
          <IoClose />
        </button>

        {/* Heading */}
        <h2
          className={`text-2xl font-bold mb-6 ${
            isDarkMode ? "text-white" : "text-[#37107A]"
          }`}
        >
          {isEditing ? "Edit Movie" : "Add New Movie"}
        </h2>

        {/* Movie Name */}
        <div className="mb-4">
          <label className={`block mb-2 font-medium ${isDarkMode ? "text-white" : "text-gray-700"}`}>
            Movie Name
          </label>

          <input
            type="text"
            placeholder="Movie Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`w-full rounded-xl border p-3 outline-none focus:ring-2 focus:ring-[#3C83F6] ${
              isDarkMode
                ? "bg-[#374151] border-[#4B5563] text-white placeholder-gray-400"
                : "bg-gray-50 border-gray-200"
            }`}
          />
        </div>

        {/* Poster */}
        <div className="mb-4">
          <label className={`block mb-2 font-medium ${isDarkMode ? "text-white" : "text-gray-700"}`}>
            Poster URL
          </label>

          <input
            type="text"
            placeholder="Poster URL"
            value={poster}
            onChange={(e) => setPoster(e.target.value)}
            className={`w-full rounded-xl border p-3 outline-none focus:ring-2 focus:ring-[#3C83F6] ${
              isDarkMode
                ? "bg-[#374151] border-[#4B5563] text-white placeholder-gray-400"
                : "bg-gray-50 border-gray-200"
            }`}
          />
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className={`block mb-2 font-medium ${isDarkMode ? "text-white" : "text-gray-700"}`}>
            Description
          </label>

          <textarea
            rows="3"
            placeholder="Movie Description"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className={`w-full rounded-xl border p-3 resize-none outline-none focus:ring-2 focus:ring-[#3C83F6] ${
              isDarkMode
                ? "bg-[#374151] border-[#4B5563] text-white placeholder-gray-400"
                : "bg-gray-50 border-gray-200"
            }`}
          />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-4 mb-5">

          <div>
            <label className={`block mb-2 font-medium ${isDarkMode ? "text-white" : "text-gray-700"}`}>
              Release Year
            </label>

            <input
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className={`w-full rounded-xl border p-3 ${
                isDarkMode
                  ? "bg-[#374151] border-[#4B5563] text-white"
                  : "bg-gray-50 border-gray-200"
              }`}
            />
          </div>

          <div>
            <label className={`block mb-2 font-medium ${isDarkMode ? "text-white" : "text-gray-700"}`}>
              Genre
            </label>

            <input
              type="text"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className={`w-full rounded-xl border p-3 ${
                isDarkMode
                  ? "bg-[#374151] border-[#4B5563] text-white"
                  : "bg-gray-50 border-gray-200"
              }`}
            />
          </div>

          <div>
            <label className={`block mb-2 font-medium ${isDarkMode ? "text-white" : "text-gray-700"}`}>
              Director
            </label>

            <input
              type="text"
              placeholder="Director Name"
              value={director}
              onChange={(e) => setDirector(e.target.value)}
              className={`w-full rounded-xl border p-3 ${
                isDarkMode
                  ? "bg-[#374151] border-[#4B5563] text-white"
                  : "bg-gray-50 border-gray-200"
              }`}
            />
          </div>

          <div>
            <label className={`block mb-2 font-medium ${isDarkMode ? "text-white" : "text-gray-700"}`}>
              Rating
            </label>

            <input
              type="number"
              step="0.1"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className={`w-full rounded-xl border p-3 ${
                isDarkMode
                  ? "bg-[#374151] border-[#4B5563] text-white"
                  : "bg-gray-50 border-gray-200"
              }`}
            />
          </div>

          <div className="col-span-2">
            <label className={`block mb-2 font-medium ${isDarkMode ? "text-white" : "text-gray-700"}`}>
              Status
            </label>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className={`w-full rounded-xl border p-3 ${
                isDarkMode
                  ? "bg-[#374151] border-[#4B5563] text-white"
                  : "bg-gray-50 border-gray-200"
              }`}
            >
              <option value="watchlist">Watchlist</option>
              <option value="watching">Watching</option>
            </select>
          </div>

        </div>

        {/* Favorite */}
        <div className="flex items-center gap-3 mb-6">
          <input
            type="checkbox"
            checked={favorite}
            onChange={(e) => setFavorite(e.target.checked)}
            className="w-5 h-5 accent-[#3C83F6]"
          />

          <FaHeart className="text-red-500" />

          <span className={isDarkMode ? "text-white" : "text-gray-700"}>
            Add to Favorites
          </span>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3">

          <button
            type="button"
            onClick={onClose}
            className={`px-5 py-2.5 rounded-xl transition ${
              isDarkMode
                ? "bg-gray-700 text-white hover:bg-gray-600"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#3C83F6] to-[#735DFF] text-white font-semibold shadow-lg hover:scale-105 transition"
          >
            {isEditing ? "Update Movie" : "Save Movie"}
          </button>

        </div>

      </form>
    </div>
  );
}

export default Form;