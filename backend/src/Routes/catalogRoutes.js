const express = require("express");
const router = express.Router();

const catalogController = require("../Controller/catalogController");

// Public movie catalog
router.get("/", catalogController.getCatalog);

// Single movie
router.get("/:id", catalogController.getMovie);

module.exports = router;