import { useEffect, useState } from "react";
import axios from "axios";

import {
  FaFilm,
  FaUsers,
  FaHeart,
  FaBookmark,
  FaPlayCircle,
} from "react-icons/fa";

const API_URL = "http://localhost:3000/admin/dashboard";

function Dashboard() {
  const [stats, setStats] = useState({
    totalMovies: 0,
    totalUsers: 0,
    totalFavorites: 0,
    totalWatchlist: 0,
    totalWatching: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const getHeaders = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem(
        "token"
      )}`,
    },
  });

  const loadDashboard = async () => {
    try {
      const response = await axios.get(
        API_URL,
        getHeaders()
      );

      setStats(response.data);
    } catch (error) {
      console.log("Dashboard Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const cards = [
    {
      title: "Total Movies",
      value: stats.totalMovies,
      icon: <FaFilm size={28} />,
      color: "bg-blue-500",
    },
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: <FaUsers size={28} />,
      color: "bg-green-500",
    },
    {
      title: "Favorites",
      value: stats.totalFavorites,
      icon: <FaHeart size={28} />,
      color: "bg-red-500",
    },
    {
      title: "Watchlist",
      value: stats.totalWatchlist,
      icon: <FaBookmark size={28} />,
      color: "bg-yellow-500",
    },
    {
      title: "Watching",
      value: stats.totalWatching,
      icon: <FaPlayCircle size={28} />,
      color: "bg-purple-500",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[70vh]">
        <p className="text-xl font-semibold">
          Loading Dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="inline-flex items-center gap-4 px-6 py-3 rounded-2xl shadow-md bg-white mb-8">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3C83F6] to-[#735DFF] flex items-center justify-center">
          <FaFilm className="text-white text-xl" />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-[#37107A]">
            Admin Dashboard
          </h1>
          <p className="text-sm text-gray-500">
            Overview & Stats
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-6">
        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">
                  {card.title}
                </p>

                <h2 className="text-4xl font-bold mt-3 text-[#3C83F6]">
                  {card.value}
                </h2>
              </div>

              <div
                className={`${card.color} w-14 h-14 rounded-xl flex items-center justify-center text-white`}
              >
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;