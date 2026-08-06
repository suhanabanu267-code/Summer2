const express = require("express");
const router = express.Router();

const catalogController = require("../Controller/catalogController");


router.get("/", catalogController.getCatalog);


router.get("/:id", catalogController.getMovie);

module.exports = router;