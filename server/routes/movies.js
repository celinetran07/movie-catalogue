const getAllMovies = require('../controller/getAllMovies');

const express = require('express');
const router = express.Router();

router.get('/movies', getAllMovies.getAllMovie);
router.get('/', (req, res) => res.send("Hello World!"));



module.exports = router;
