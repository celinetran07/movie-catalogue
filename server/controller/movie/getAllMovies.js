const DB = require('../../db/mongo/db');
const cache = require('memory-cache');
const db = new DB();

const collectionmovies = 'movies';

/**
 * This method gets all Movies title and image from MongoDB or cache
 * @param req The request object
 * @param res The response object
 * @author Harout Dabbaghian
 */
async function getAllMovie(req, res) {
    try {
        let comments = cache.get('movies');
        console.log('getAllMovies from cache');
        if (!comments) {
            console.log('getAllMovies before cache');
            // Get Data From Database
            comments = await getAllMoviesDataMongo();
            // Cache Data
            cache.put('movies', comments);
        }
        res.status(200).json(comments);
    } catch (err) {
        console.error(err);
        res.sendStatus(404);
    }
}

/**
 * This method gets all Movies title and image from MongoDB
 * @returns [Object] The comments data
 * @author Harout Dabbaghian
 */
async function getAllMoviesDataMongo() {
    try {
        const collection = db.db.collection(collectionmovies);
        //get only the name and image of the movie
        const movies = await collection.find({}, { projection: { _id: 1, title: 1, imageUrl: 1 } }).toArray();
        return movies;
    } catch (err) {
        throw Error('Error in getAllMoviesDataMongo' + err);
    }
}

module.exports = {
    getAllMovie,
    getAllMoviesDataMongo
};