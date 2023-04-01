// Route controllers
const getAllMoviesController = require('../controller/getAllMovies');
const movieDetails = require("../controller/getMovieDetails");
const getMovieByKeyword = require("../controller/getMovieByKeyword");
const getMoviesByGenre = require("../controller/getMoviesByGenre");
const getMoviesByVotes = require("../controller/getMoviesByVotes");
const getMoviesByTitles = require("../controller/getMoviesByTitles");
const getRatingsByMovie = require("../controller/getRatingsByMovie");
const postRatingsByMovie = require("../controller/postRatingsByMovie");
const getAllGenres = require("../controller/getAllGenres");

// Express
const express = require('express');
const router = express.Router();

// All Movies and All Genres
router.get("/", getAllMoviesController.getAllMovie);
router.get("/genres", (req, res) => getAllGenres.getAllGenres(req, res));
// Movie Details
router.get("/details/:id", (req, res) => movieDetails.getMovieDetails(req, res, req.params.id));
// Filtering and Sorting
router.get("/search/:title", (req, res) => getMovieByKeyword.getMovieByKeyword(req, res, req.params.title));
router.get("/filter/:genre", (req, res) => getMoviesByGenre.getMoviesByGenre(req, res, req.params.genre));
router.get("/sortVotes/", (req, res) => getMoviesByVotes.getMoviesByVotes(req, res));
router.get("/sortTitles/", (req, res) => getMoviesByTitles.getMoviesByTitles(req, res));
// Ratings
router.get("/ratings/:id", (req, res) => getRatingsByMovie.getRatingsByMovie(req, res, req.params.id));
router.post("/sendRating/:id", async(req, res) => {
    try {
        const { id } = req.params; // movieId
        const { rating } = req.body; // rating value
        console.log(id + rating);
        await postRatingsByMovie.postRatingsByMovie(id, rating);
        return res.status(201).json({ message: 'Rating sent' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to send rating' });
    }
});

module.exports = router;
