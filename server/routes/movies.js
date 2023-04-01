/**
 * @file movies.js
 * @fileoverview This file contains all the routes for the movies.
 * @author Harout Dabbaghian
 */

const getAllMoviesController = require('../controller/movie/getAllMovies');
const movieDetails = require("../controller/movie/getMovieDetails");
const getAllGenres = require("../controller/movie/getAllGenres");
const express = require('express');
const router = express.Router();

router.get("/", getAllMoviesController.getAllMovie);
router.get("/genres", (req, res) => getAllGenres.getAllGenres(req, res));
router.get("/details/:id", (req, res) => movieDetails.getMovieDetails(req, res, req.params.id));


module.exports = router;
