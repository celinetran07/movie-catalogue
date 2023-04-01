const DB = require('../../db/mongo/db');
const cache = require('memory-cache');
const db = new DB();

const collectionmovies = 'movies';

/**
 * This method gets all Movies id, image and vote_averagefrom MongoDB or cache ordered by votes average
 * @param req The request object
 * @param res The response object
 * @author Amina Turdalieva
 */
async function getMoviesByVotes(req, res) {
    try {
        let orderedByVotes = "sortedByVotes";
        console.log(orderedByVotes)
        let movie = cache.get(orderedByVotes);
        console.log(`getMovie '${orderedByVotes}' from cache`);
        if (!movie) {
            console.log(`getMovieDataMongo '${orderedByVotes}' before cache`);
            // Get Data From Database
            movie = await getMoviesByGenreMongo();
            // Cache Data
            cache.put(orderedByVotes, movie);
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
 * This method gets all Movies id, image and vote_average from MongoDB ordered by votes from high to low
 * @param req movieGenre
 * @returns [Object] The movies id, imageUrl and vote_average
 * @author Amina Turdalieva
 */
async function getMoviesByGenreMongo() {
    try {
        const collection = db.db.collection(collectionmovies);
        //get only the name and image of the movie
        const movies = await collection.find({}, { projection: { _id: 1, imageUrl: 1, vote_average:1} }).sort({vote_average: -1}).toArray();  
        return movies;
    } catch (err) {
        throw Error('Error in getAllMoviesDataMongo' + err);
    }
}

module.exports = {
    getMoviesByVotes
};
