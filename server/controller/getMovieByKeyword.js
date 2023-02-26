// This will be a function to get the movies by keyword search
// For now, I will be reading a hardcoded json that mocks the db for testing purposes.
const getAllMoviesController = require('../controller/getAllMovies');
const collectionmovies = 'movies';

// const jsonData = {
//     "movies": [
//         {
//             "Title": "Spider-Man: No Way Home",
//             "Release_Date": "2021-12-15",
//             "Overview": "Peter Parker is unmasked and no longer able to separate his normal life from the high-stakes of bein...",
//             "Vote_Average": 8.3,
//             "Original_Language": "en",
//             "Genre" : "Action, Adventure, Science Fiction"
//         },
//         {
//             "Title": "The Batman",
//             "Release_Date": "2022-03-01",
//             "Overview": "In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his...",
//             "Vote_Average": 8.1,
//             "Original_Language": "en",
//             "Genre" : "Crime, Mystery, Thriller"
//         }
//     ]
// }

// This function checks if the titles of movies from db include the title entered by the user 
async function getMovieByKeyword(req, res, movieTitle){
    try {
        let jsonData = await getAllMoviesController.getAllMoviesDataMongo();
        let response = new Array();
        for (let movie in jsonData){
            if (jsonData[movie].title.toLowerCase().includes(movieTitle.toLowerCase())){
                response.push(jsonData[movie]);
            }
        }
        res.status(200).json(response);
    }
    catch(err){
        console.log(err);
        res.sendStatus(404);
    }
}


module.exports = {
    getMovieByKeyword,
};


// const DB = require('../db/db');
// const cache = require('memory-cache');
// const db = new DB();

// const collectionmovies = 'movies';

// /**
//  * This method gets all Movies title and image from MongoDB or cache
//  * @param req The request object
//  * @param res The response object
//  * @author Amina Turdalieva
//  */
// async function getMovieByKeyword(req, res, movieTitle) {
//     try {
//         let comments = cache.get('movies');
//         console.log('getAllMovies from cache');
//         if (!comments) {
//             console.log('getAllMovies before cache');
//             // Get Data From Database
//             comments = await getAllMoviesDataMongo(movieTitle);
//             // Cache Data
//             cache.put('movies', comments);
//         }
//         res.status(200).json(comments);
//     } catch (err) {
//         console.error(err);
//         res.sendStatus(404);
//     }
// }

// /**
//  * This method gets all Movies title and image from MongoDB
//  * @returns [Object] The comments data
//  * @author Harout Dabbaghian
//  */
// async function getAllMoviesDataMongo(movieTitle) {
//     try {
//         const collection = db.db.collection(collectionmovies);
//         //get only the name and image of the movie
//         const movies = await collection.find({title : {$regex : movieTitle.toLowerCase()}}, { projection: { _id: 0, title: 1, imageUrl: 1 } }).toArray();  
//         return movies;
//     } catch (err) {
//         throw Error('Error in getAllMoviesDataMongo' + err);
//     }
// }

// module.exports = {
//     getMovieByKeyword,
// };


