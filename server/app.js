const cors = require("cors");
const express = require('express');
const app = express();
const path = require("path");
const movieDetails = require("./controller/getMovieDetails");
const getMovieByKeyword = require("./controller/getMovieByKeyword");
const session = require("express-session");
const { OAuth2Client } = require('google-auth-library');
const bodyParser = require("body-parser");
const dotenv = require('dotenv');
// const createClient = require('redis').createClient;
const RedisClient =  require('./redis/db')
const redisClient = new RedisClient();

// console.log("RedisClient: ", redisClient);

const RedisStore = require('connect-redis').default;
const compression = require("compression");
const movies = require('./routes/movies');

dotenv.config();



const store = new RedisStore({ client: redisClient , prefix: 'session:' });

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


const usersKey = 'users';

app.post("/auth", async(req, res) => {
    const { token } = req.body;
    const ticket = await client.verifyIdToken({
        idToken: token,
        audience: process.env.GOOGLE_CLIENT_ID
    });
    if (!ticket)
        return res.sendStatus(401);
    const { name, email, picture } = ticket.getPayload();
    const user = { "name": name, "email": email, "picture": picture };
    // TODO: save the user to Redis instead of the in-memory array
    redisClient.setAsync(usersKey, email, JSON.stringify(user), (err, reply) => {
        if (err) {
            return res.sendStatus(500);
        }
        // create a session using email as the unique identifier
        req.session.regenerate(function(err) {
            if (err) {
                return res.sendStatus(500);
            }
            // store the user's email in the session
            req.session.email = email;
            res.json({ user: user });
        });
    });
});



function isAuthenticated(req, res, next) {
    const email = req.session.email;
    if (!email) {
        return res.sendStatus(401);
    }
    // TODO: verify the session using Redis instead of the in-memory array
    redisClient.getAsync(usersKey, email, (err, user) => {
        if (err) {
            return res.sendStatus(500);
        }
        if (!user) {
            return res.sendStatus(401);
        }
        req.user = JSON.parse(user);
        next();
    });
}

//route for authenticated users only
app.get("/protected",
    isAuthenticated,
    function(req, res) {
        //would actually be doing something
        res.status(200).send(`${req.session.user} is authenticated`);

    }
);

app.get("/logout", isAuthenticated, function(req, res, next) {
    const email = req.session.email;
    // destroy the session
    req.session.destroy(function(err) {
        if (err) {
            return res.sendStatus(500);
        }
        // delete the user information from Redis
        redisClient.delAsync(usersKey, email, (err, reply) => {
            if (err) {
                return res.sendStatus(500);
            }
            res.clearCookie('id');
            res.sendStatus(200);
        });
    });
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