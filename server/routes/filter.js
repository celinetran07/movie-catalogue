/**
 * @file filter.js
 * @description This file contains the routes for filtering and sorting movies
 * @author Harout Dabbaghian
 */

const getMovieByKeyword = require("../controller/filter/getMovieByKeyword");
const getMoviesByGenre = require("../controller/filter/getMoviesByGenre");
const getMoviesByVotes = require("../controller/filter/getMoviesByVotes");
const getMoviesByTitles = require("../controller/filter/getMoviesByTitles");
const express = require('express');
const router = express.Router();

// Filtering and Sorting
router.get("/search/:title", (req, res) => getMovieByKeyword.getMovieByKeyword(req, res, req.params.title));
router.get("/movie/:genre", (req, res) => getMoviesByGenre.getMoviesByGenre(req, res, req.params.genre));
router.get("/sortVotes/", (req, res) => getMoviesByVotes.getMoviesByVotes(req, res));
router.get("/sortTitles/", (req, res) => getMoviesByTitles.getMoviesByTitles(req, res));


module.exports = router;
