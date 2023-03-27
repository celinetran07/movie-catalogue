const DB = require('../db/mongo/db');
const cache = require('memory-cache');
const db = new DB();
var double = require("mongodb").Double

const collectionmovies = 'ratings';

/**
 * This method gets the ratings from MovyBox users from MongoDB or cache and calculates the average
 * @param req The request object
 * @param res The response object
 * @param id The movie id (req.params.id)
 * @author Amina Turdalieva
 */
async function postRatingsByMovie(movieId, rating) {
   const collection = db.db.collection(collectionmovies);
   const result = await collection.insertOne({ movie_id
    : movieId }, {
       $push: {
        rating: new double(rating)
       }
   })

}

module.exports = {
    postRatingsByMovie,
};
