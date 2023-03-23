const DB = require('../db/mongo/db');
const cache = require('memory-cache');
const db = new DB();

// Collection from MongoDB that will be used for queries.
const collection = 'movies';

/**
 * Get a list of genres from the movies in the database.
 * 
 * 
 * @param req Request object
 * @param res Response object containing a json array of genres
 * @author Mathieu Laramée Pelosse
 */
async function getAllGenres(req, res) {
    try {
        // Check if the genres are already cached.
        let genres = cache.get('genres');
        if (!genres) {
            // TODO: Get all Genres from database
            cache.put('genres', genres);
        }
        // Return the json containing the genres.
        res.status(200).json(genres);
    } catch (err) {
        console.error(err);
        res.sendStatus(500);
    }
}