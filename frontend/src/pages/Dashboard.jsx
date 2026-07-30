import Sidebar from "../common/Sidebar";
import Header from "../components/Header";
import MovieCard from "../components/MovieCard";

import { useMovies } from "../context/MovieContext";
import { useAuth } from "../context/AuthContext";
import { useUI } from "../context/UIContext";


function Dashboard({ filter = "all" }) {

  const {
    movies,
    trendingMovies,
    isDarkMode,
    searchTerm,
  } = useMovies();


  const { isLoggedIn } = useAuth();
  const { openLoginPopup } = useUI();



  const isProtectedPage = [
    "watchlist",
    "watching",
    "favorites",
  ].includes(filter);



  const filteredMovies = movies.filter((movie) => {

    switch (filter) {

      case "watchlist":
        return movie.status === "watchlist";


      case "watching":
        return movie.status === "watching";


      case "favorites":
        return movie.favorite;


      default:
        return true;
    }

  });



  const pageTitle = () => {

    if (filter === "favorites")
      return "❤️ Favorites";

    if (filter === "watchlist")
      return "📺 Watchlist";

    if (filter === "watching")
      return "▶ Watching";

    if (searchTerm)
      return "🔍 Search Results";


    return "🎬 Movie Collection";
  };




  return (

    <div
      className={`min-h-screen flex ${
        isDarkMode
          ? "bg-[#111827]"
          : "bg-[#E5E7F6]"
      }`}
    >


      {/* Sidebar */}

      <Sidebar />



      {/* Main Content */}

      <main
        className={`flex-1 rounded-[40px] m-5 ml-0 shadow-xl overflow-hidden ${
          isDarkMode
            ? "bg-gradient-to-br from-[#111827] via-[#1F2937] to-[#374151]"
            : "bg-gradient-to-br from-[#EEF4FF] via-[#F8FAFC] to-[#E0ECFF]"
        }`}
      >


        <Header />



        <div className="p-8">


          {/* Protected Pages */}

          {isProtectedPage && !isLoggedIn ? (


            <div className="flex flex-col items-center justify-center py-40">


              <h2
                className={`text-3xl font-bold mb-4 ${
                  isDarkMode
                    ? "text-white"
                    : "text-[#32256F]"
                }`}
              >
                Login Required
              </h2>



              <p
                className={`mb-6 ${
                  isDarkMode
                    ? "text-gray-400"
                    : "text-gray-500"
                }`}
              >
                Please login to view your movies.
              </p>



              <button
                onClick={openLoginPopup}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#3C83F6] to-[#735DFF] text-white font-semibold"
              >
                Login Now
              </button>


            </div>



          ) : (



            <>


              {/* Trending Movies */}

              {filter === "all" &&
                searchTerm === "" &&
                trendingMovies.length > 0 && (

                <>


                  <h2
                    className={`text-3xl font-bold mb-6 ${
                      isDarkMode
                        ? "text-white"
                        : "text-[#32256F]"
                    }`}
                  >
                    🔥 Trending Movies
                  </h2>



                  <div className="flex flex-wrap gap-6 mb-14">


                    {trendingMovies.map((movie) => (

                      <MovieCard
                        key={`trend-${movie.tmdbId}`}
                        movie={movie}
                      />

                    ))}


                  </div>


                </>

              )}





              {/* Movie Collection */}


              <h2
                className={`text-3xl font-bold mb-6 ${
                  isDarkMode
                    ? "text-white"
                    : "text-[#32256F]"
                }`}
              >
                {pageTitle()}
              </h2>





              <div className="flex flex-wrap gap-6">


                {filteredMovies.length > 0 ? (


                  filteredMovies.map((movie) => (

                    <MovieCard
                      key={movie.tmdbId}
                      movie={movie}
                    />

                  ))



                ) : (



                  <div className="w-full flex flex-col items-center justify-center py-20">


                    <div className="text-6xl mb-4">
                      🎬
                    </div>



                    <h3
                      className={`text-2xl font-semibold mb-2 ${
                        isDarkMode
                          ? "text-white"
                          : "text-[#32256F]"
                      }`}
                    >
                      No Movies Found
                    </h3>




                    <p
                      className={`${
                        isDarkMode
                          ? "text-gray-400"
                          : "text-gray-500"
                      }`}
                    >

                      {searchTerm
                        ? "Try searching with another movie title."
                        : "There are no movies available in this section."}

                    </p>



                  </div>

                )}


              </div>



            </>

          )}


        </div>


      </main>


    </div>

  );

}


export default Dashboard;