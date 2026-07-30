const AdminMovie = require("../Models/AdminMovie");
const Movie = require("../Models/Movie");
const User = require("../Models/UserModel");
const {
  searchMovies,
  getMovieDetails,
} = require("../services/tmdbService");


/* ==========================================
   Dashboard Statistics
========================================== */

exports.getDashboardStats = async (req, res) => {
  try {

    const [
      totalMovies,
      totalUsers,
      totalFavorites,
      totalWatchlist,
      totalWatching,
    ] = await Promise.all([

      AdminMovie.countDocuments(),

      User.countDocuments(),

      Movie.countDocuments({
        favorite: true,
      }),

      Movie.countDocuments({
        status: "watchlist",
      }),

      Movie.countDocuments({
        status: "watching",
      }),

    ]);


    res.status(200).json({
      totalMovies,
      totalUsers,
      totalFavorites,
      totalWatchlist,
      totalWatching,
    });


  } catch(error){

    res.status(500).json({
      message:"Failed to load dashboard statistics.",
      error:error.message,
    });

  }
};




/* ==========================================
   Search Movies From TMDB
========================================== */

exports.searchTMDBMovies = async(req,res)=>{

  try{

    const {query}=req.query;


    if(!query || !query.trim()){

      return res.status(400).json({
        message:"Search query is required.",
      });

    }


    const movies = await searchMovies(query);


    res.status(200).json(movies);


  }catch(error){

    res.status(500).json({
      message:"TMDB search failed.",
      error:error.message,
    });

  }

};





/* ==========================================
   Get TMDB Movie Details
========================================== */

exports.getTMDBMovieDetails = async(req,res)=>{

  try{

    const movie = await getMovieDetails(
      req.params.tmdbId
    );


    res.status(200).json(movie);


  }catch(error){

    res.status(500).json({
      message:"Failed to fetch TMDB movie details.",
      error:error.message,
    });

  }

};





/* ==========================================
   Get All Admin Movies
========================================== */

exports.getAllMovies = async(req,res)=>{

  try{

    const movies = await AdminMovie
      .find()
      .sort({
        createdAt:-1,
      });


    res.status(200).json(movies);


  }catch(error){

    res.status(500).json({
      message:"Failed to load movies.",
      error:error.message,
    });

  }

};





/* ==========================================
   Add Movie
========================================== */

exports.addMovie = async(req,res)=>{

  try{

    const {
      tmdbId,
      title,
      name,
      poster,
      backdrop,
      overview,
      desc,
      year,
      rating,
      genre,
    } = req.body;



    const existingMovie =
      await AdminMovie.findOne({
        tmdbId,
      });



    if(existingMovie){

      return res.status(400).json({
        message:"Movie already exists.",
      });

    }



    const movie =
      await AdminMovie.create({

        tmdbId,

        title,

        name,

        poster,

        backdrop,

        overview,

        desc,

        year,

        rating,

        genre,

        createdBy:req.user.id,

      });



    res.status(201).json(movie);



  }catch(error){

    res.status(500).json({
      message:"Failed to add movie.",
      error:error.message,
    });

  }

};





/* ==========================================
   Update Movie
========================================== */

exports.updateMovie = async(req,res)=>{

  try{

    const movie =
      await AdminMovie.findByIdAndUpdate(

        req.params.id,

        req.body,

        {
          new:true,
          runValidators:true,
        }

      );



    if(!movie){

      return res.status(404).json({
        message:"Movie not found.",
      });

    }



    res.status(200).json(movie);



  }catch(error){

    res.status(500).json({
      message:"Failed to update movie.",
      error:error.message,
    });

  }

};





/* ==========================================
   Delete Movie
========================================== */

exports.deleteMovie = async(req,res)=>{

  try{

    const movie =
      await AdminMovie.findByIdAndDelete(
        req.params.id
      );



    if(!movie){

      return res.status(404).json({
        message:"Movie not found.",
      });

    }



    res.status(200).json({
      message:"Movie deleted successfully.",
    });



  }catch(error){

    res.status(500).json({
      message:"Failed to delete movie.",
      error:error.message,
    });

  }

};





/* ==========================================
   Get All Users
========================================== */

exports.getAllUsers = async(req,res)=>{

  try{

    const users =
      await User.find()
      .select("-password")
      .sort({
        createdAt:-1,
      });



    res.status(200).json(users);



  }catch(error){

    res.status(500).json({
      message:"Failed to load users.",
      error:error.message,
    });

  }

};