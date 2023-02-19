const express = require("express");
const app = express();
let cors = require("cors");
let movieDetails = require("./controller/getMovieDetails")
let getMovieByKeyword = require("./controller/getMovieByKeyword")

app.use(cors());

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.get("/details/:title", (req, res) => movieDetails.getMovieDetails(req, res, req.params.title));

app.get("/search/:title", (req, res) => getMovieByKeyword.getMovieByKeyword(req, res, req.params.title));

module.exports = app;