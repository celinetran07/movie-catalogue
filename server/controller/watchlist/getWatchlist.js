const DB = require('../../db/mongo/db');
const cache = require('memory-cache');
const { ObjectId } = require('mongodb');
const db = new DB();

const collectionmovies = 'movies';
const collectionwatchlist = 'watchlist';

/**
 * This method gets all Movies title and image from MongoDB or cache
 * @param req The request object
 * @param res The response object
 * @param userEmail The email of the user whose watchlist to retrieve
 * @returns The user's watchlist, or a 404 response if the user has no watchlist
 * @Author Harout Dabbaghian
 */
async function getUserMovies(req, res, userEmail) {
    try {
        let watchlist = cache.get(userEmail);
        console.log(`getWatchlist '${userEmail}' from cache`);
        if (!watchlist) {
            console.log(`getWatchlistDataMongo '${userEmail}' before cache`);
            // Get Data From Database
            watchlist = await getUserWatchlistMongo(userEmail);
            // Cache Data
            cache.put(userEmail, watchlist);
        }
        if (watchlist) {
            res.status(200).json(watchlist);
        } else {
            res.sendStatus(404);
        }
    } catch (err) {
        console.error(err);
        res.sendStatus(500);
    }
}

/**
 * This method gets a user's watchlist from MongoDB
 * @param userEmail The email of the user whose watchlist to retrieve
 * @returns An array of movie objects in the user's watchlist, or null if the user has no watchlist
 * @Author Harout Dabbaghian
 */
async function getUserWatchlistMongo(userEmail) {
    try {
        const collection = db.db.collection(collectionwatchlist);
        const watchlist = await collection.findOne({ userID: userEmail });
        if (watchlist) {
            // Get the movie objects for the user's watchlist
            const movieIds = watchlist.movies.map((movie) => new ObjectId(movie.id));
            const movieCollection = db.db.collection(collectionmovies);
            const movies = await movieCollection
                .find({ _id: { $in: movieIds } })
                .toArray();
            // Combine the movie objects with the watchlist data
            return movies;
        } else {
            return null;
        }
    } catch (err) {
        throw new Error('Error in getUserWatchlistMongo: ' + err);
    }
}

/**
 *This method gets a user 's watchlist Movie id from MongoDB *
 @param userEmail The email of the user whose watchlist to retrieve *
 @returns An array of movie objects in the user 's watchlist, or null if the user has no watchlist *
 @Author Harout Dabbaghian *
 */

async function getUserWatchlistMovieId(userEmail) {
    const collection = db.db.collection(collectionwatchlist);
    const watchlist = await collection.findOne({ userID: userEmail });
    return watchlist;
}

module.exports = {
    getUserMovies,
    getUserWatchlistMovieId,
    getUserWatchlistMongo,
};