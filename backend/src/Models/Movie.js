const mongoose = require("mongoose");

const MovieSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please add a movie name"],
      trim: true,
    },
    desc: {
      type: String,
      trim: true,
      default: "",
    },
    year: {
      type: String,
      default: "",
    },
    genre: {
      type: String,
      default: "",
    },
    director: {
      type: String,
      default: "",
    },
    rating: {
      type: String,
      default: "",
    },
    poster: {
      type: String,
      default: "",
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

module.exports = mongoose.model("Movie", MovieSchema);