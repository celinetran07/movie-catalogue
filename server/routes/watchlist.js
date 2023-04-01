/**
 * @file watchlist.js
 * @fileoverview Watchlist routes
 * @author Harout Dabbaghian
 */
const getWatchlist = require('../controller/watchlist/getWatchlist');
const postWatchlist = require('../controller/watchlist/postWatchlist');
const deleteWatchlist = require('../controller/watchlist/deleteWatchlist');
const express = require('express');
const router = express.Router();

router.get('/watchlist/:id', (req, res) =>
    getWatchlist.getUserMovies(req, res, req.params.id)
);

router.post('/watchlist/:id', async(req, res) => {
    try {
        const { id } = req.params;
        const { objectID } = req.body;

        if (!objectID) {
            return res.status(400).json({ error: 'objectID parameter is required' });
        }

        const userWatchlist = await getWatchlist.getUserWatchlistMovieId(id);

        if (!userWatchlist) {
            await postWatchlist.addMovieToWatchlist(id, objectID);
            return res.status(201).json({ message: 'Movie added to watchlist' });
        }

        const movieExists = userWatchlist.movies.some(
            (movie) => movie.toString() === objectID
        );

        if (movieExists) {
            return res.status(409).json({ error: 'Movie already in watchlist' });
        }

        await postWatchlist.addMovieToWatchlist(id, objectID);
        return res.status(201).json({ message: 'Movie added to watchlist' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to add movie to watchlist' });
    }
});

router.delete('/watchlist/:id', async(req, res) => {
    const { id } = req.params;
    const { objectID } = req.body;
    await deleteWatchlist.deleteMovieFromWatchlist(id, objectID);
    res.status(200).json({ message: `Movie with ID ${objectID} deleted from watchlist ${id}` });
});

module.exports = router;
