/**
 * @file app.js
 * @fileoverview This file contains the main express app.
 * @author Harout Dabbaghian
 */

const cors = require("cors");
const express = require('express');
const app = express();
const path = require("path");
const bodyParser = require("body-parser");
const dotenv = require('dotenv');
const compression = require("compression");
const connectRedis = require("connect-redis");
const session = require('express-session');
//routers 
const movies = require('./routes/movies');
const auth = require('./routes/auth');
const watchlist = require('./routes/watchlist');
const filter = require('./routes/filter');
const rating = require('./routes/rating');


const RedisStore = connectRedis.default;

const RedisClient = require('./db/redis/db');
const redisClient = new RedisClient().client;

dotenv.config();

const store = new RedisStore({ client: redisClient });

app.use(cors());
app.use(express.static(path.join(__dirname, '../client/build')));
app.use(express.json());
app.use(bodyParser.json());
app.use(compression());


app.use(session({
    secret: process.env.SECRET,
    name: 'id',
    saveUninitialized: false,
    resave: false,
    store: store,
    cookie: {
        maxAge: 120000,
        secure: false,
        httpOnly: true,
        sameSite: 'strict'
    }
}));

// Routes
app.use('/google', auth);

app.use('/movies', movies);

app.use('/watchlist', watchlist);

app.use('/filter', filter);

app.use('/rating', rating);

app.get("/", (req, res) => {
    res.sendFile(path.resolve("../client/build/index.html"));
});


// Default 404 route
app.use((req, res) => res.sendStatus(404));

module.exports = app;