const DB = require('../../db/mongo/db');
const db = new DB();

const collectionwatchlist = 'watchlist';


async function deleteMovieFromWatchlist(userID, objectID) {
    const collection = db.db.collection(collectionwatchlist);

    const result = await collection.updateOne({ userID: userID }, {
        $pull: {
            movies: { id: objectID }
        }
    })
}



module.exports = {
    deleteMovieFromWatchlist
};