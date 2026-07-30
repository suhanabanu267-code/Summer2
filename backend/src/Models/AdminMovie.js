const mongoose = require("mongoose");

const AdminMovieSchema = new mongoose.Schema(
  {
    // TMDB Movie ID
    tmdbId: {
      type: Number,
      required: true,
      unique: true,
    },

    // Movie Information
    title: {
      type: String,
      required: true,
      trim: true,
    },

    name: {
      type: String,
      default: "",
    },

    poster: {
      type: String,
      default: "",
    },

    backdrop: {
      type: String,
      default: "",
    },

    overview: {
      type: String,
      default: "",
    },

    desc: {
      type: String,
      default: "",
    },

    year: {
      type: String,
      default: "",
    },

    rating: {
      type: String,
      default: "0",
    },

    genre: {
      type: String,
      default: "Movie",
    },

    // Admin who added the movie
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,

    toJSON: {
      virtuals: true,

      transform: (doc, ret) => {
        ret.id = ret._id;

        delete ret._id;
        delete ret.__v;
      },
    },
  }
);

module.exports = mongoose.model("AdminMovie", AdminMovieSchema);