import {useState, useEffect} from "react";
import { useLocation } from "react-router";

/**
 * This component display all the details of a movie
 * @returns React MovieDetails Component
 * @author Amina Turdalieva
 */
function MovieDetails(props) {
  const [movieDetails, setMovieDetails] = useState([]);
  const location = useLocation();
  const movieId = location.state?.id;
  

  useEffect(() => {data()}, []);
  const data = async() => {
    const response = await fetch("./movies/details/"+movieId);
    let data = await response.json();
    setMovieDetails(data[0]);
  };
  
  return (
    <div className="movieDetails">
      <img src={movieDetails.imageUrl} alt="movie poster"/>
      <p> Title: {movieDetails.title}</p>
      <p> Release Date: {movieDetails.release_date}</p>
      <p> Overview: {movieDetails.overview}</p>
      <p> Vote averag: {movieDetails.vote_average} </p>
      <p> Genre: {movieDetails.genre} </p>
    </div> 
  );
}

export default MovieDetails;
