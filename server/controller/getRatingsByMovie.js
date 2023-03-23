const DB = require('../db/mongo/db');
const cache = require('memory-cache');
const db = new DB();
var mongoObjId = require("mongodb").ObjectId

const collectionmovies = 'ratings';

/**
 * This method gets the ratings from MovyBox users from MongoDB or cache and calculates the average
 * @param req The request object
 * @param res The response object
 * @param id The movie id (req.params.id)
 * @author Amina Turdalieva
 */
async function getRatingsByMovie(req, res, id) {
    try {
        let rating = cache.get(id);
        console.log(`getMovie '${id}' from cache`);
        if (!rating) {
            console.log(`getMovieDataMongo '${id}' before cache`);
            // Get Data From Database
            rating = await getMovieDataMongo(id);
            // Cache Data
            cache.put(id, rating);
        }
        if (rating) {
          res.status(200).json(rating);
        } else {
          res.sendStatus(404);
        }
    } catch (err) {
        console.error(err);
        res.sendStatus(500);
    }
}

/**
 * This method gets ratings average from MongoDB (that users voted)
 * @returns [Object] The rating average
 * @author Amina Turdalieva
 */
async function getMovieDataMongo(id) {
    try {
        const collection = db.db.collection(collectionmovies);
        //if id exist in the database, send all its info
        const movie = await collection.aggregate(
            [
              {
                $group:
                  {
                    _id: "$movie_id",
                    avgRating: { $avg: "$rating" }
                  }
              }
            ]
         ).toArray();
        return movie;
    } catch (err) {
        throw Error('Error in getMovieDataMongo' + err);
    }
}

module.exports = {
    getRatingsByMovie,
};
