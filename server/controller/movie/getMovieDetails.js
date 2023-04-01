const DB = require('../../db/mongo/db');
const cache = require('memory-cache');
const db = new DB();
var mongoObjId = require("mongodb").ObjectId

const collectionmovies = 'movies';

/**
 * This method gets one movie information from MongoDB or cache
 * @param req The request object
 * @param res The response object
 * @param title The movie title (req.params.title)
 * @author Amina Turdalieva
 */
async function getMovieDetails(req, res, id) {
    try {
        let movie = cache.get(id);
        console.log(`getMovie '${id}' from cache`);
        if (!movie) {
            console.log(`getMovieDataMongo '${id}' before cache`);
            // Get Data From Database
            movie = await getMovieDataMongo(id);
            // Cache Data
            cache.put(id, movie);
        }
        if (movie) {
          res.status(200).json(movie);
        } else {
          res.sendStatus(404);
        }
    } catch (err) {
        console.error(err);
        res.sendStatus(500);
    }
}

/**
 * This method gets one movie information from MongoDB
 * @returns [Object] The movie data
 * @author Amina Turdalieva
 */
async function getMovieDataMongo(id) {
    try {
        const collection = db.db.collection(collectionmovies);
        //if id exist in the database, send all its info
        const movie = await collection.find({ _id : mongoObjId(id) }).toArray();
        return movie;
    } catch (err) {
        throw Error('Error in getMovieDataMongo' + err);
    }
}

module.exports = {
    getMovieDetails,
};
