import {useState, useEffect} from "react";

function MovieDetails(props) {
  const [movieDetails, setMovieDetails] = useState([]);
  const movieId = props.id;

  useEffect(() => {data()}, []);
  const data = async() => {
    const response = await fetch("./movies/details/"+movieId);
    let data = await response.json();
    setMovieDetails(data[0]);
  };
  
  return (
    <div className="movieDetails">
      <button className="removeButton" onClick={(event) => props.closeDetails(event)}>
        X
      </button>
      <p> Title: {movieDetails.title}</p>
      <p> Release Date: {movieDetails.release_date}</p>
      <p> Overview: {movieDetails.overview}</p>
      <p> Vote averag: {movieDetails.vote_average} </p>
      <p> Genre: {movieDetails.genre} </p>
    </div> 
  );
}

export default MovieDetails;
