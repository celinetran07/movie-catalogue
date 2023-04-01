const DB = require('../../db/mongo/db');
const cache = require('memory-cache');
const db = new DB();

const collectionmovies = 'movies';

/**
 * This method gets all Movies id, title and image from MongoDB or cache sorted by titles alphabetically
 * @param req The request object
 * @param res The response object
 * @author Amina Turdalieva
 */
async function getMoviesByTitles(req, res) {
    try {
        let orderedByTitles = "sortedByTitles";
        console.log(orderedByTitles)
        let movie = cache.get(orderedByTitles);
        console.log(`getMovie '${orderedByTitles}' from cache`);
        if (!movie) {
            console.log(`getMovieDataMongo '${orderedByTitles}' before cache`);
            // Get Data From Database
            movie = await getMoviesByTitlesMongo();
            // Cache Data
            cache.put(orderedByTitles, movie);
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
 * This method gets all Movies id, image, title from MongoDB sorted by title alphabetically
 * @param req movieGenre
 * @returns [Object] The movies data
 * @author Amina Turdalieva
 */
async function getMoviesByTitlesMongo() {
    try {
        const collection = db.db.collection(collectionmovies);
        //get only the name and image of the movie
        const movies = await collection.find({}, { projection: { _id: 1, imageUrl: 1, title:1} }).sort({title: 1}).toArray();  
        return movies;
    } catch (err) {
        throw Error('Error in getAllMoviesDataMongo' + err);
    }
}

module.exports = {
   getMoviesByTitles
};
