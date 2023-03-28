const ObjectId = require('mongodb').ObjectId;
const DB = require('../../db/mongo/db');
const db = new DB();

const collectionName = 'watchlist';

/**
 *
 * @param {'*'} userID
 * @param {*} movieId
 * @returns
 * @Author Harout Dabbaghian
 * Delete movie from watchlist
 */
async function deleteMovieFromWatchlist(userID, movieId) {
    const collection = db.db.collection(collectionName);
    const result = await collection.updateOne({ userID: userID }, {
        $pull: {
            movies: new ObjectId(movieId),
        },
    });

    return result.modifiedCount;
}

module.exports = { deleteMovieFromWatchlist };