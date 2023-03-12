const cors = require("cors");
const express = require('express');
const app = express();
const path = require("path");
const movieDetails = require("./controller/getMovieDetails");
const getMovieByKeyword = require("./controller/getMovieByKeyword");
const { OAuth2Client } = require('google-auth-library');
const bodyParser = require("body-parser");
const dotenv = require('dotenv');
const compression = require("compression");
const movies = require('./routes/movies');
const auth = require('./routes/auth');
const connectRedis = require("connect-redis");
const session = require('express-session');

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

app.use('/google', auth);


app.get("/", (req, res) => {
    res.sendFile(path.resolve("../client/build/index.html"));
});


app.get("/details/:title", (req, res) => movieDetails.getMovieDetails(req, res, req.params.title));

app.get("/search/:title", (req, res) => getMovieByKeyword.getMovieByKeyword(req, res, req.params.title));

// Routes
app.use('/movies', movies);

// Default 404 route
app.use((req, res) => res.sendStatus(404));

module.exports = app;