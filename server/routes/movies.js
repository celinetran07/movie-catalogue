const getAllMoviesController = require('../controller/getAllMovies');
const getMovieController = require('../controller/getMovie');
let movieDetails = require("../controller/getMovieDetails");
let getMovieByKeyword = require("../controller/getMovieByKeyword");
let getMoviesByGenre = require("../controller/getMoviesByGenre");
const path = require('path');
const express = require('express');
const router = express.Router();

router.get('/movies', getAllMoviesController.getAllMovie);
router.get('/movies/:title', getMovieController.getMovie);
router.get('/', (req, res) => res.send("Hello World!"));
router.get("/details/:id", (req, res) => movieDetails.getMovieDetails(req, res, req.params.id));
router.get("/search/:title", (req, res) => getMovieByKeyword.getMovieByKeyword(req, res, req.params.title));
router.get("/filter/:genre", (req, res) => getMoviesByGenre.getMoviesByGenre(req, res, req.params.genre));

module.exports = router;
