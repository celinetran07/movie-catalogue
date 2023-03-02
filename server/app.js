let cors = require("cors");
const express = require('express');
const app = express();
const path = require("path");
let movieDetails = require("./controller/getMovieDetails")
let getMovieByKeyword = require("./controller/getMovieByKeyword")

app.use(cors());

// app.get("/", (req, res) => {
//     res.sendFile(path.resolve("../client/build/index.html"));
// });
const compression = require("compression");
const movies = require('./routes/movies');

app.get("/details/:title", (req, res) => movieDetails.getMovieDetails(req, res, req.params.title));

app.get("/search/:title", (req, res) => getMovieByKeyword.getMovieByKeyword(req, res, req.params.title));

app.use(express.static('../client/build'))
app.use(express.json());
app.use(compression());

// Routes
app.use('/movies', movies);

// Default 404 route
app.use((req, res) => res.sendStatus(404));

module.exports = app;