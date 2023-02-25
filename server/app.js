let cors = require("cors");
const express = require('express');
const app = express();
const compression = require("compression");
const movies = require('./routes/movies');



app.use(cors());

app.use(express.static('../client/build'))
app.use(express.json());
app.use(compression());

// Routes
app.use('/movies', movies);

// Default 404 route
app.use((req, res) => res.sendStatus(404));

module.exports = app;
