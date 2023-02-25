const getAllMoviesController = require('../controller/getAllMovies');
const getMovieController = require('../controller/getMovie');

const express = require('express');
const router = express.Router();

router.get('/movies', getAllMoviesController.getAllMovie);
router.get('/movies/:title', getMovieController.getMovie);
router.get('/', (req, res) => res.send("Hello World!"));



module.exports = router;
