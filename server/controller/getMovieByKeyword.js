// This controller uses the getAllMovies controller, it uses the function that gets all movies from db
// checks if the movie title includes the one entered by the user
const getAllMoviesController = require('../controller/getAllMovies');
const collectionmovies = 'movies';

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
