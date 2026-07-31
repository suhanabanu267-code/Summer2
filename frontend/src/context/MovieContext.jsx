import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import axios from "axios";

import { useAuth } from "./AuthContext";
import { useUI } from "./UIContext";

import {
  getTrendingMovies,
  getPopularMovies,
  getImageUrl,
} from "../services/tmdb";


const MovieContext = createContext();


const PREF_API = `${import.meta.env.VITE_API_URL}/movies`;
const CATALOG_API = `${import.meta.env.VITE_API_URL}/catalog`;



export function MovieProvider({ children }) {


  const { currentUser } = useAuth();
  const { openLoginPopup } = useUI();


  const [movies, setMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");

  const [isDarkMode, setIsDarkMode] = useState(false);



  const getHeaders = () => ({
    headers:{
      Authorization:
        `Bearer ${localStorage.getItem("token")}`
    }
  });



  useEffect(()=>{

    loadMovies();

  },[currentUser, searchTerm]);





  const formatMovie = (
    movie,
    preferences
  )=>{


    const movieId =
      movie.tmdbId || movie.id;



    const pref =
      preferences[movieId];



    return {

      id: movieId,

      tmdbId: movieId,


      title:
        movie.title ||
        movie.name ||
        "Unknown Movie",


      name:
        movie.name ||
        movie.title ||
        "Unknown Movie",



      poster:
        movie.poster ||
        getImageUrl(
          movie.poster_path
        ),



      backdrop:
        movie.backdrop ||
        getImageUrl(
          movie.backdrop_path,
          "original"
        ),



      overview:
        movie.overview ||
        movie.desc ||
        "",



      desc:
        movie.desc ||
        movie.overview ||
        "",



      year:
        movie.year ||
        movie.release_date?.substring(0,4)
        ||
        "",



      rating:
        movie.rating ||
        movie.vote_average?.toString()
        ||
        "0",



      genre:
        movie.genre ||
        "Movie",



      favorite:
        pref?.favorite ?? false,


      status:
        pref?.status ?? null,


    };

  };







  const loadMovies = async()=>{


    try{


      // TMDB movies

      const [
        trending,
        popular

      ] = await Promise.all([

        getTrendingMovies(),

        getPopularMovies()

      ]);




      // Admin added movies

      const catalogResponse =
        await axios.get(
          CATALOG_API
        );


      const adminMovies =
        catalogResponse.data;




      const allMovies = [

        ...trending,

        ...popular,

        ...adminMovies,

      ];





      // remove duplicate

      const uniqueMovies =
        Array.from(

          new Map(

            allMovies.map(movie=>[

              movie.tmdbId ||
              movie.id,

              movie

            ])

          ).values()

        );





      let finalMovies =
        uniqueMovies;





      // Search

      if(searchTerm.trim()){


        finalMovies =
          uniqueMovies.filter(movie=>

            (
              movie.title ||
              movie.name ||
              ""
            )
            .toLowerCase()
            .includes(
              searchTerm.toLowerCase()
            )

          );

      }






      // User preferences

      let preferences = {};



      if(currentUser){


        try{


          const response =
            await axios.get(
              PREF_API,
              getHeaders()
            );



          response.data.forEach(movie=>{


            preferences[movie.tmdbId]
              =
            movie;


          });



        }catch(error){


          console.log(
            "Preference loading error:",
            error
          );


        }

      }







      const formatted =
        finalMovies.map(movie=>

          formatMovie(
            movie,
            preferences
          )

        );





      setMovies(formatted);


      setTrendingMovies(
        formatted.slice(0,10)
      );



    }catch(error){


      console.log(
        "Movie loading error:",
        error
      );


    }


  };









  const savePreference =
  async(
    movie,
    data
  )=>{


    if(!currentUser){

      openLoginPopup();

      return;

    }





    const body = {


      tmdbId:
        movie.tmdbId,


      title:
        movie.title,


      name:
        movie.name,


      poster:
        movie.poster,


      backdrop:
        movie.backdrop,


      overview:
        movie.overview,


      desc:
        movie.desc,


      year:
        movie.year,


      rating:
        movie.rating,


      genre:
        movie.genre,



      favorite:
        movie.favorite,



      status:
        movie.status,



      ...data


    };




    try{


      await axios.post(

        PREF_API,

        body,

        getHeaders()

      );


    }catch(error){


      console.log(
        "Save preference error:",
        error
      );


    }


  };









  const updateLocalMovie =
  (
    tmdbId,
    data
  )=>{


    setMovies(prev=>

      prev.map(movie=>

        movie.tmdbId === tmdbId

        ?

        {
          ...movie,
          ...data
        }

        :

        movie

      )

    );



    setTrendingMovies(prev=>

      prev.map(movie=>

        movie.tmdbId === tmdbId

        ?

        {
          ...movie,
          ...data
        }

        :

        movie

      )

    );


  };









  const toggleFavorite =
  async(tmdbId)=>{


    if(!currentUser){

      openLoginPopup();

      return;

    }




    const movie =
      movies.find(

        m =>
        m.tmdbId === tmdbId

      );



    console.log(
      "Selected movie:",
      movie
    );



    if(!movie)
      return;





    const favorite =
      !movie.favorite;





    updateLocalMovie(

      tmdbId,

      {
        favorite
      }

    );





    await savePreference(

      movie,

      {
        favorite
      }

    );


  };









  const changeStatus =
  async(
    tmdbId,
    status
  )=>{


    if(!currentUser){

      openLoginPopup();

      return;

    }




    const movie =
      movies.find(

        m =>
        m.tmdbId === tmdbId

      );




    console.log(
      "Selected movie:",
      movie
    );




    if(!movie)
      return;





    updateLocalMovie(

      tmdbId,

      {
        status
      }

    );





    await savePreference(

      movie,

      {
        status
      }

    );


  };









  useEffect(()=>{


    document.body.classList.toggle(

      "dark",

      isDarkMode

    );


  },[isDarkMode]);








  return (

    <MovieContext.Provider

      value={{

        movies,

        trendingMovies,


        searchTerm,

        setSearchTerm,


        loadMovies,


        toggleFavorite,


        changeStatus,


        isDarkMode,

        setIsDarkMode,


      }}

    >

      {children}


    </MovieContext.Provider>

  );


}






export function useMovies(){

  return useContext(MovieContext);

}