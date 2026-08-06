const mongoose = require("mongoose");

const MovieSchema = new mongoose.Schema(
  {
    
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

   
    tmdbId: {
      type: Number,
      required: true,
    },


    title: {
      type: String,
      required: true,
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

    status: {
      type: String,
      enum: ["watchlist", "watching"],
      default: "watchlist",
    },

    favorite: {
      type: Boolean,
      default: false,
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

MovieSchema.index(
  {
    userId: 1,
    tmdbId: 1,
  },
  {
    unique: true,
  }
);

module.exports = mongoose.model("Movie", MovieSchema);