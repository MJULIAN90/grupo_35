const express = require("express");
const { createMovie } = require("../controllers/createMoviesController");

const routerPost = express.Router();

routerPost.post("/peliculas", createMovie);

module.exports = routerPost;
