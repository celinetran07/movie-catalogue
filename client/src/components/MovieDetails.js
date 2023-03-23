import { useState, useEffect } from "react";
import { useLocation } from "react-router";
import { useTranslation } from 'react-i18next';

/**
 * This component display all the details of a movie
 * @returns React MovieDetails Component
 * @author Amina Turdalieva
 */
function MovieDetails() {
  const { t } = useTranslation();

  const [movieDetails, setMovieDetails] = useState([]);
  const location = useLocation();
  const movieId = location.state?.id;
  
  useEffect(() => {data()}, []);
  
  const data = async() => {
    const response = await fetch("./movies/details/"+movieId);
    let data = await response.json();
    // Created a comma-separated list of genres.
    data[0].genre = data[0].genre.join(', ');
    setMovieDetails(data[0]);
  };
  
  return (
    <div className="movieDetails">
      <img src={movieDetails.imageUrl} alt="movie poster"/>
      <p> {t('description.title')}: {movieDetails.title}</p>
      <p> {t('description.release')}: {movieDetails.release_date}</p>
      <p> {t('description.overview')}: {movieDetails.overview}</p>
      <p> {t('description.vote')}: {movieDetails.vote_average} </p>
      <p> {t('description.genre')}: {movieDetails.genre} </p>
    </div> 
  );
}

export default MovieDetails;
