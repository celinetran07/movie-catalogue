let getWatchlist = require("../controller/watchlist/getWatchlist");
let postWatchlist = require("../controller/watchlist/postWatchlist");
const express = require('express');
const router = express.Router();

router.get("/watchlist/:id", (req, res) => getWatchlist.getUserMovies(req, res, req.params.id));

router.post('/watchlist/:id', async (req, res) => {
  const { id } = req.params;
  const { objectID } = req.body;
  try {
    const watchlist = await getWatchlist.getUserMovies(req, res, id);
    console.log(watchlist);
    const movieExists = watchlist.movies.some(movie => movie.id === objectID);
    if (movieExists) {
      res.status(409).json({ error: 'Movie already in watchlist' });
    } else {
      await postWatchlist.addMovieToWatchlist(id, objectID);
      res.status(201).json({ message: 'Movie added to watchlist' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add movie to watchlist' });
  }
});

router.get('/', (req, res) => res.send("Hello World!"));

module.exports = router;
