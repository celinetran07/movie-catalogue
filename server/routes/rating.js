/**
 * @file rating.js
 * @fileoverview This file contains all the routes for the ratings.
 * @author Amina, Harout
 */ 
const getRatingsByMovie = require("../controller/rating/getRatingsByMovie");
const postRatingsByMovie = require("../controller/rating/postRatingsByMovie");
const express = require('express');
const router = express.Router();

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
