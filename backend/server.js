const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/db");
const movieRoutes = require("./src/Routes/movieRoutes");

const server = express();
const PORT = 3000;

connectDB();

server.use(cors());
server.use(express.json());

server.get("/", (req, res) => {
  res.status(200).send("Movie Server is running");
});

server.use("/movies", movieRoutes);

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});