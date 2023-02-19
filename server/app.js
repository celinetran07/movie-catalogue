const express = require("express");
const app = express();
let cors = require("cors");
let movieDetails = require("./controller/getMovieDetails")

app.use(cors());

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.get('/details', (req, res) => movieDetails.getMovieDetails(req, res, "no"));

module.exports = app;