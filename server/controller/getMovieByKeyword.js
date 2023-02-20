// This will be a function to get the movies by keyword search
// For now, I will be reading a hardcoded json that mocks the db for testing purposes.
const jsonData = {
    "movies": [
        {
            "Title": "Spider-Man: No Way Home",
            "Release_Date": "2021-12-15",
            "Overview": "Peter Parker is unmasked and no longer able to separate his normal life from the high-stakes of bein...",
            "Vote_Average": 8.3,
            "Original_Language": "en",
            "Genre" : "Action, Adventure, Science Fiction"
        },
        {
            "Title": "The Batman",
            "Release_Date": "2022-03-01",
            "Overview": "In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his...",
            "Vote_Average": 8.1,
            "Original_Language": "en",
            "Genre" : "Crime, Mystery, Thriller"
        },
        {
            "Title": "The Batman",
            "Release_Date": "2022-03-01",
            "Overview": "In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his...",
            "Vote_Average": 8.1,
            "Original_Language": "en",
            "Genre" : "Crime, Mystery, Thriller"
        }
    ]
}

// This function checks if the titles of movies from db include the title entered by the user 
async function getMovieByKeyword(req, res, movieTitle){
    try {
        let response = new Array();
        for (let movie in jsonData.movies){
            if (jsonData.movies[movie].Title.includes(movieTitle)){
                response.push(jsonData.movies[movie]);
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

