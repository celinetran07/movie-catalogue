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
    <section className="movieDetails">
      <img src={movieDetails.imageUrl} alt="movie poster"/>
      <h1> {t('description.title')}: {movieDetails.title}</h1>
      <p> <strong>{t('description.release')}:</strong> {movieDetails.release_date}</p>
      <p> <strong>{t('description.overview')}:</strong> {movieDetails.overview}</p>
      <p> <strong>{t('description.vote')}:</strong> {movieDetails.vote_average} </p>
      <p> <strong>{t('description.genre')}:</strong> {movieDetails.genre} </p>
    </section>
  );
}

export default MovieDetails;
