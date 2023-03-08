let cors = require("cors");
const express = require('express');
const app = express();
const path = require("path");

app.use(cors());

app.get("/", (req, res) => {
    res.sendFile(path.resolve("../client/build/index.html"));
});
const compression = require("compression");
const movies = require('./routes/movies');
const translate = require('./routes/translate');

app.use(express.static('../client/build'))
app.use(express.json());
app.use(compression());

// Routes
app.use('/movies', movies);

app.use('/translate', translate);


// Default 404 route
app.use((req, res) => res.sendStatus(404));

module.exports = app;