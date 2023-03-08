let cors = require("cors");
const express = require('express');
const app = express();
const path = require("path");
let movieDetails = require("./controller/getMovieDetails")
let getMovieByKeyword = require("./controller/getMovieByKeyword")

const session = require("express-session");
const { OAuth2Client } = require('google-auth-library');
const bodyParser = require("body-parser");
const dotenv = require('dotenv');
dotenv.config();

app.use(cors());


const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const users = [];

app.use(bodyParser.json());

// Use the session middleware, expires after 20 minutes
app.use(session({
    secret: process.env.SECRET, //used to sign the session id
    name: 'id', //name of the session id cookie
    saveUninitialized: false, //don't create session until something stored
    resave: false,
    cookie: {
        maxAge: 120000, //time in ms
        //should only sent over https, but set to false for testing and dev on localhost
        secure: false,
        httpOnly: true, //can't be accessed via JS
        sameSite: 'strict' //only sent for requests to same origin
    }
}));


app.post("/auth", async(req, res) => {
    //TODO: should validate that the token was sent first
    const { token } = req.body;
    const ticket = await client.verifyIdToken({
        idToken: token,
        audience: process.env.GOOGLE_CLIENT_ID
    });
    if (!ticket)
        return res.sendStatus(401); //unauthorized (token invalid)
    const { name, email, picture } = ticket.getPayload();
    // TODO: you may want to upsert (update or insert if new) the user's name, email and picture in the database - step 4
    const user = { "name": name, "email": email, "picture": picture };
    const existing = users.findIndex(u => u.email === user.email);
    if (existing < 0) {
        users.push(user);
    } else {
        users[existing] = user;
    }
    //TODO: create a session cookie send it back to the client - step 5
    //create a session, using email as the unique identifier
    req.session.regenerate(function(err) {
        if (err) {
            return res.sendStatus(500); //server error, couldn't create the session
        }
        //store the user's info in the session
        req.session.user = user;
        res.json({ user: user });
    });

});


//middleware to verify the session
function isAuthenticated(req, res, next) {
    if (!req.session.user) {
        return res.sendStatus(401); //unauthorized
    }
    next();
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
    //destroy the session
    req.session.destroy(function(err) {
        //callback invoked after destroy returns
        if (err) {
            return res.sendStatus(500); //server error, couldn't destroy the session
        }
        res.clearCookie('id'); //clear the cookie
        res.sendStatus(200);
    });
});




app.get("/", (req, res) => {
    res.sendFile(path.resolve("../client/build/index.html"));
});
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