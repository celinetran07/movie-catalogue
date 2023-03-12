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

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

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

const isAuthenticated = (req, res, next) => {
    if (!req.session.user) {
        return res.sendStatus(401); // unauthorized
    }
    next();
};

app.post("/auth", async (req, res) => {
    const { token } = req.body;
    const ticket = await client.verifyIdToken({
        idToken: token,
        audience: process.env.GOOGLE_CLIENT_ID
    });
    if (!ticket) {
        return res.sendStatus(401);
    }
    const { name, email, picture } = ticket.getPayload();
    const user = { "name": name, "email": email, "picture": picture };
    req.session.regenerate(function (err) {
        if (err) {
            return res.sendStatus(500);
        }
        req.session.user = user;
        res.json({ user: user });
    });
});

app.get("/protected", isAuthenticated, function (req, res) {
    res.status(200).send(`${req.session.user} is authenticated`);
});

app.get("/logout", isAuthenticated, function (req, res) {
    req.session.destroy(function (err) {
        if (err) {
            return res.sendStatus(500);
        }
        res.clearCookie('id');
        res.sendStatus(200);
    });
});

app.get("/auth/user", isAuthenticated, function(req, res) {
    res.json({ user: req.session.user });
  });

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