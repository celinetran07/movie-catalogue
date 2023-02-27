import {useState, useEffect} from "react";

function MovieDetails(props) {
  const [movieDetails, setMovieDetails] = useState([]);
  // The title of the clicked movie will be passed through props 
  const movieTitle = "The Batman";

  useEffect(() => {data()}, []);
  const data = async() => {
    const response = await fetch("http://localhost:8081/details/"+movieTitle);
    setMovieDetails(await response.json());
  };
  
  return (
    <div className="movieDetails">
      <p> Title: {movieDetails.Title}</p>
      <p> Release Date: {movieDetails.Release_Date}</p>
      <p> Overview: {movieDetails.Overview}</p>
      <p> Vote averag: {movieDetails.Vote_Average} </p>
      <p> Original Language: {movieDetails.Original_Language} </p>
      <p> Genre: {movieDetails.Genre} </p>
    </div> 
  );
}

export default MovieDetails;
