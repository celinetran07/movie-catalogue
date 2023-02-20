 const express = require("express");
 const app = express();
 let cors = require("cors");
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

 app.use(cors());

 app.get("/", (req, res) => {
     res.json(jsonData);
 });

 app.get("/details/:title", (req, res) => movieDetails.getMovieDetails(req, res, req.params.title));

 app.get("/search/:title", (req, res) => {
     getMovieByKeyword.getMovieByKeyword(req, res, req.params.title)
     console.log("dddd" + req.params.title)
 });

 module.exports = app;