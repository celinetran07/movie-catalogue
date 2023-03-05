const DB = require('../db/db');
const cache = require('memory-cache');
const db = new DB();

const collectionmovies = 'movies';

/**
 * This method gets all Movies title and image from MongoDB or cache by genre
 * @param req The request object
 * @param res The response object
 * @author Amina Turdalieva
 */
async function getMoviesByGenre(req, res, genre) {
    try {
        let movie = cache.get(genre);
        console.log(`getMovie '${genre}' from cache`);
        if (!movie) {
            console.log(`getMovieDataMongo '${genre}' before cache`);
            // Get Data From Database
            movie = await getMoviesByGenreMongo(genre);
            // Cache Data
            cache.put(genre, movie);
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
 * This method gets all Movies title and image from MongoDB containing the substring entered by the user in search bar
 * @param req movieTitle
 * @returns [Object] The movies data
 * @author Amina Turdalieva
 */
async function getMoviesByGenreMongo(movieGenre) {
    try {
        const collection = db.db.collection(collectionmovies);
        //get only the name and image of the movie
        const movies = await collection.find({genre: {$regex: movieGenre, $options: "$i"}}, { projection: { _id: 0, title: 1, imageUrl: 1 } }).toArray();  
        return movies;
    } catch (err) {
        throw Error('Error in getAllMoviesDataMongo' + err);
    }
}

module.exports = {
    getMoviesByGenre
};
