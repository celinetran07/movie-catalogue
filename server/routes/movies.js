const getAllMoviesController = require('../controller/getAllMovies');
const getMovieController = require('../controller/getMovie');
let movieDetails = require("../controller/getMovieDetails");
let getMovieByKeyword = require("../controller/getMovieByKeyword");
let getMoviesByGenre = require("../controller/getMoviesByGenre");
let getMoviesByVotes = require("../controller/getMoviesByVotes");
let getMoviesByTitles = require("../controller/getMoviesByTitles");
let getAllGenres = require("../controller/getAllGenres");
const express = require('express');
const router = express.Router();

router.get('/movies', getAllMoviesController.getAllMovie);
router.get('/movies/:title', getMovieController.getMovie);
router.get('/', (req, res) => res.send("Hello World!"));
router.get("/details/:id", (req, res) => movieDetails.getMovieDetails(req, res, req.params.id));
router.get("/search/:title", (req, res) => getMovieByKeyword.getMovieByKeyword(req, res, req.params.title));
router.get("/filter/:genre", (req, res) => getMoviesByGenre.getMoviesByGenre(req, res, req.params.genre));
router.get("/sortVotes/", (req, res) => getMoviesByVotes.getMoviesByVotes(req, res));
router.get("/sortTitles/", (req, res) => getMoviesByTitles.getMoviesByTitles(req, res));
router.get("/genres/", (req, res) => getAllGenres.getAllGenres(req, res));

module.exports = router;
