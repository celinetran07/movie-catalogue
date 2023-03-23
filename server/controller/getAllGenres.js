const DB = require('../db/mongo/db');
const cache = require('memory-cache');
const db = new DB();

// Collection from MongoDB that will be used for queries.
const collection = 'movies';

/**
 * Get a list of genres from the movies in the database.
 * @param req Request object
 * @param res Response object containing a json array of genres
 * @author Mathieu Laramée Pelosse
 */
async function getAllGenres(req, res) {
    try {
        // Check if the genres are already cached.
        let genres = cache.get('genres');
        if (!genres) {
            genres = await fetchGenres();
            cache.put('genres', genres);
        }
        // Return the json containing the genres.
        res.status(200).json(genres);
    } catch (err) {
        console.error(err);
        res.sendStatus(500);
    }
}

/**
 * Get an array of genres from movies stored in the database.
 * @returns Array containing distinct genres in the database
 * @author Mathieu Laramée Pelosse
 */
async function fetchGenres() {
    // Key that will be used in the distinct search.
    const key = "genre";
    try {
        const genreCol = db.db.collection(collection);
        // Get distinct genres from the genre field of movies.
        const genres = await genreCol.distinct(key);
        return genres;
    } catch (err) {
        throw Error('Error while getting all Genres from the database: ' + err);
    }
}

// /**
//  * Clean the genres containing spaces and double-quotes
//  * @param arr Array containing genres that need to be cleaned
//  * @returns Array containing cleaned and unique genres
//  * @author Mathieu Laramée Pelosse
//  */
// function cleanGenres(arr) {
//     // Used to store clean values
//     let clean = [];
//     arr.forEach((elem) => {
//         // Remove leading spaces and any lingering double-quotes
//         elem = elem.replace(/^\s/g, '');
//         elem = elem.replace('"', '');
//         clean.push(elem);
//     });
    
//     // Create a set to remove duplicate values after cleaning
//     return [...new Set(clean)];
// }

module.exports = {
    getAllGenres
};
