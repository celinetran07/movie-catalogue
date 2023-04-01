const DB = require('../../db/mongo/db');
const cache = require('memory-cache');
const db = new DB();

const collectionmovies = 'movies';

/**
 * This method gets all Movies title and image from MongoDB or cache
 * @param req The request object
 * @param res The response object
 * @author Amina Turdalieva
 */
async function getMovieByKeyword(req, res, movieTitle) {
    try {
        let movie = cache.get(movieTitle);
        console.log(`getMovie '${movieTitle}' from cache`);
        if (!movie) {
            console.log(`getMovieDataMongo '${movieTitle}' before cache`);
            // Get Data From Database
            movie = await getMoviesByKeywordMongo(movieTitle);
            // Cache Data
            cache.put(movieTitle, movie);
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
async function getMoviesByKeywordMongo(movieTitle) {
    try {
        const collection = db.db.collection(collectionmovies);
        //get only the name and image of the movie
        const movies = await collection.find({title: {$regex: movieTitle, $options: "$i"}}, { projection: { _id: 1, title: 1, imageUrl: 1 } }).toArray();  
        return movies;
    } catch (err) {
        throw Error('Error in getAllMoviesDataMongo' + err);
    }
}

module.exports = {
    getMovieByKeyword
};
