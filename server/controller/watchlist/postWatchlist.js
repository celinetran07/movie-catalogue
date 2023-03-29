const ObjectId = require('mongodb').ObjectId;
const DB = require('../../db/mongo/db');
const cache = require('memory-cache');
let getWatchlist = require('./getWatchlist');
const db = new DB();

const collectionWatchlist = 'watchlist';

/**
 * This method adds a movie to a user's watchlist in MongoDB and cache
 * @param req The request object, containing the userID and objectID of the movie to add
 * @param res The response object
 * @returns A success message or a 500 response if an error occurs
 * @Author Harout Dabbaghian
 */

async function addMovieToWatchlist(userID, objectID) {
    // Add the movie to the user's watchlist in MongoDB and cache
    const collection = db.db.collection(collectionWatchlist);
    const result = await collection.updateOne({ userID: userID }, {
        $push: {
            movies: new ObjectId(objectID),
        },
    });

    // If the user has no watchlist, create one
    if (result.matchedCount === 0) {
        const newWatchlist = { userID: userID, movies: [new ObjectId(objectID)] };
        await collection.insertOne(newWatchlist);
    }

    // Get the updated watchlist from MongoDB, including the newly added movie
    const watchlist = await getWatchlist.getUserWatchlistMongo(userID);
    cache.put(userID, watchlist);
}


module.exports = {
    addMovieToWatchlist,
};