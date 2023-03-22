const DB = require('../db/mongo/db');
const cache = require('memory-cache');
const db = new DB();

const collectionmovies = 'movies';

/**
 * This method gets one movie information from MongoDB or cache
 * @param req The request object
 * @param res The response object
 * @author Harout Dabbaghian
 */
async function getMovie(req, res) {
    try {
        const title = req.params.title;
        let movie = cache.get(title);
        console.log(`getMovie '${title}' from cache`);
        if (!movie) {
            console.log(`getMovieDataMongo '${title}' before cache`);
            // Get Data From Database
            movie = await getMovieDataMongo(title);
            // Cache Data
            cache.put(title, movie);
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
 * @author Harout Dabbaghian
 */
async function getMovieDataMongo(imageUrl) {
    try {
        const collection = db.db.collection(collectionmovies);
        //if title exist in the database, send it description, year, rating, title
        const movies = await collection.find({ imageUrl: imageUrl }, { projection: { _id: 0, title: 1, overview: 1, release_date: 1, vote_average: 1 } }).toArray();
        return movies;
    } catch (err) {
        throw Error('Error in getMovieDataMongo' + err);
    }
}

module.exports = {
    getMovie,
};
