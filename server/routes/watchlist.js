let getWatchlist = require("../controller/watchlist/getWatchlist");
const express = require('express');
const router = express.Router();


router.get("/watchlist/:id", (req, res) => getWatchlist.getUserMovies(req, res, req.params.id));
router.get('/', (req, res) => res.send("Hello World!"));

module.exports = router;