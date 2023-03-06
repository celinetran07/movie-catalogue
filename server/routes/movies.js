const getAllMoviesController = require('../controller/getAllMovies');
const getMovieController = require('../controller/getMovie');
let movieDetails = require("../controller/getMovieDetails")
let getMovieByKeyword = require("../controller/getMovieByKeyword")

const express = require('express');
const router = express.Router();

router.get('/movies', getAllMoviesController.getAllMovie);
router.get('/movies/:imageUrl', getMovieController.getMovie);
router.get('/', (req, res) => res.send("Hello World!"));
router.get("/details/:title", (req, res) => movieDetails.getMovieDetails(req, res, req.params.title));
router.get("/search/:title", (req, res) => getMovieByKeyword.getMovieByKeyword(req, res, req.params.title));


module.exports = router;
