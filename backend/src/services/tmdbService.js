const axios = require("axios");

const TMDB_API = "https://api.themoviedb.org/3";

const tmdb = axios.create({
  baseURL: TMDB_API,
});


const searchMovies = async (query) => {

  const response = await tmdb.get("/search/movie", {
    params:{
      api_key: process.env.TMDB_API_KEY,
      language:"en-US",
      query,
      include_adult:false,
    }
  });

  return response.data.results;
};



const getMovieDetails = async(id)=>{

  const response = await tmdb.get(`/movie/${id}`,{
    params:{
      api_key:process.env.TMDB_API_KEY,
      language:"en-US",
    }
  });


  return response.data;
};



module.exports = {
  searchMovies,
  getMovieDetails
};