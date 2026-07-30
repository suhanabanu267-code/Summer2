import axios from "axios";


const API_KEY = import.meta.env.VITE_TMDB_API_KEY;


const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});



// Error Handler
const handleError = (error) => {
  console.error(
    "TMDB API Error:",
    error.response?.data || error.message
  );

  throw error;
};



// Popular Movies
export const getPopularMovies = async () => {
  try {

    const response = await tmdb.get("/movie/popular", {
      params:{
        api_key: API_KEY,
        language:"en-US",
        page:1,
      },
    });

    return response.data.results;

  } catch(error){
    handleError(error);
  }
};



// Trending Movies
export const getTrendingMovies = async () => {
  try {

    const response = await tmdb.get("/trending/movie/week", {
      params:{
        api_key:API_KEY,
        language:"en-US",
      },
    });

    return response.data.results;

  } catch(error){
    handleError(error);
  }
};



// Search Movies
export const searchMovies = async(query)=>{

  if(!query.trim()) return [];

  try{

    const response = await tmdb.get("/search/movie",{
      params:{
        api_key:API_KEY,
        language:"en-US",
        query,
        include_adult:false,
      },
    });


    return response.data.results;

  }catch(error){
    handleError(error);
  }
};



// Genres
export const getGenres = async()=>{

  try{

    const response = await tmdb.get("/genre/movie/list",{
      params:{
        api_key:API_KEY,
        language:"en-US",
      },
    });


    return response.data.genres;

  }catch(error){
    handleError(error);
  }
};



// Movie Details
export const getMovieDetails = async(id)=>{

  try{

    const response = await tmdb.get(`/movie/${id}`,{
      params:{
        api_key:API_KEY,
        language:"en-US",
      },
    });


    return response.data;

  }catch(error){
    handleError(error);
  }
};



// Credits
export const getMovieCredits = async(id)=>{

  try{

    const response = await tmdb.get(`/movie/${id}/credits`,{
      params:{
        api_key:API_KEY,
        language:"en-US",
      },
    });


    return response.data;

  }catch(error){
    handleError(error);
  }
};



// Videos
export const getMovieVideos = async(id)=>{

  try{

    const response = await tmdb.get(`/movie/${id}/videos`,{
      params:{
        api_key:API_KEY,
        language:"en-US",
      },
    });


    return response.data.results;

  }catch(error){
    handleError(error);
  }
};



// Similar Movies
export const getSimilarMovies = async(id)=>{

  try{

    const response = await tmdb.get(`/movie/${id}/similar`,{
      params:{
        api_key:API_KEY,
        language:"en-US",
        page:1,
      },
    });


    return response.data.results;

  }catch(error){
    handleError(error);
  }
};



// Image URL
export const getImageUrl = (
  path,
  size="w500"
)=>{

  if(!path){
    return "https://dummyimage.com/500x750/d1d5db/000000&text=No+Image";
  }


  return `https://image.tmdb.org/t/p/${size}${path}`;

};



export default tmdb;