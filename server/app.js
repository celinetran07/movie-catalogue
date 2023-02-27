let cors = require("cors");
const express = require('express');
const app = express();
let movieDetails = require("./controller/getMovieDetails")
let getMovieByKeyword = require("./controller/getMovieByKeyword")

const jsonData = [{
        "Title": "Spider-Man: No Way Home",
        "Release_Date": "2021-12-15",
        "Overview": "Peter Parker is unmasked and no longer able to separate his normal life from the high-stakes of bein...",
        "Vote_Average": 8.3,
        "Original_Language": "en",
        "Genre": "Action, Adventure, Science Fiction"
    },
    {
        "Title": "The Batman",
        "Release_Date": "2022-03-01",
        "Overview": "In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his...",
        "Vote_Average": 8.1,
        "Original_Language": "en",
        "Genre": "Crime, Mystery, Thriller"
    }
]

app.get("/", (req, res) => {
    res.send("Hello World!");
});
const compression = require("compression");
const movies = require('./routes/movies');

app.get("/", (req, res) => {
    res.json(jsonData);
});

app.get("/details/:title", (req, res) => movieDetails.getMovieDetails(req, res, req.params.title));

app.use(express.static('../client/build'))
app.use(express.json());
app.use(compression());

// Routes
app.use('/movies', movies);

// Default 404 route
app.use((req, res) => res.sendStatus(404));

module.exports = app;