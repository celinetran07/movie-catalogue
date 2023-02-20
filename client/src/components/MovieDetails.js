import {useState, useEffect} from "react";

function MovieDetails(props) {
  const [movieDetails, setMovieDetails] = useState([]);

  useEffect(() => {data()}, []);
  const data = async() => {
    const response = await fetch("http://localhost:8080/details/The%20Batman");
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
