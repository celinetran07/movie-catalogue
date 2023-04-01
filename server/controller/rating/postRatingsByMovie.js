const DB = require('../../db/mongo/db');
const cache = require('memory-cache');
const db = new DB();
var double = require("mongodb").Double

const collectionratings = 'ratings';

/**
 * This method gets the ratings from MovyBox users from MongoDB or cache and calculates the average
 * @param req The request object
 * @param res The response object
 * @param id The movie id (req.params.id)
 * @author Amina Turdalieva
 */
async function postRatingsByMovie(movieId, rating) {
   const collection = db.db.collection(collectionratings);
   const result = await collection.updateOne({ movie_id: movieId }, {
       $push: {
        ratings: new double(rating)
       }
   });

     // If the movie has no ratings, create one
     if (result.matchedCount === 0) {
        const ratings = { movie_id: movieId, ratings: [new double(rating)] };
        await collection.insertOne(ratings);
    }


}

module.exports = {
    postRatingsByMovie,
};
