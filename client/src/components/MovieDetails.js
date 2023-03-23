import {useState, useEffect} from "react";
import { useLocation } from "react-router";
import { useTranslation, Trans } from 'react-i18next';

/**
 * This component display all the details of a movie
 * @returns React MovieDetails Component
 * @author Amina Turdalieva
 */
function MovieDetails(props) {
  const { t, i18n} = useTranslation();

  const [movieDetails, setMovieDetails] = useState([]);
  const [movieRatings, setMovieRatings] = useState([]);
  const location = useLocation();
  const movieId = location.state?.id;
  

  useEffect(() => {data()}, []);
  const data = async() => {
    const response = await fetch("./movies/details/"+movieId);
    let data = await response.json();
    setMovieDetails(data[0]);
  };

  useEffect(() => {ratings()}, []);
  const ratings = async() => {
    const response = await fetch("./movies/ratings/"+movieId);
    let data = await response.json();
    setMovieRatings(data[0]);
  };
  
  return (
    <div className="movieDetails">
      <img src={movieDetails.imageUrl} alt="movie poster"/>
      <p> {t('description.title')}: {movieDetails.title}</p>
      <p> {t('description.release')}: {movieDetails.release_date}</p>
      <p> {t('description.overview')}: {movieDetails.overview}</p>
      <p> {t('description.vote')}: {movieDetails.vote_average} </p>
      <p> {t('description.genre')}: {movieDetails.genre} </p>
      <p> {t('description.ratings')}: {movieRatings.avgRating} </p>
    </div> 
  );
}

export default MovieDetails;
