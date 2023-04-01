import { useState, useEffect } from "react";
import { useLocation } from "react-router";
import { useTranslation} from 'react-i18next';
import { Rating } from 'react-simple-star-rating'
import "../Styles/MovieDetails.scss";
import Nav from '../Nav';

/**
 * This component display all the details of a movie
 * @returns React MovieDetails Component
 * @author Amina Turdalieva
 */
function MovieDetails() {
  const { t } = useTranslation();

  const [movieDetails, setMovieDetails] = useState([]);
  const [movieRatings, setMovieRatings] = useState([]);
  const [userRating, setUserRating] = useState([]);
  const [readOnly, setReadOnly] = useState(false);
  const [userID, setUserEmail] = useState('');
  const [isLogged, setIsLogged] = useState(false);
  const location = useLocation();
  const movieId = location.state?.id;

  useEffect(() => {
    document.title = "Movie Details"; 
    }, []);
    
  // Populated the movie details
  useEffect(() => {data()},);
  const data = async() => {
    const response = await fetch("./movies/details/"+movieId);
    let data = await response.json();
    // Created a comma-separated list of genres.
    data[0].genre = data[0].genre.join(', ');
    setMovieDetails(data[0]);
  };

  // Populates the user's ratings
  useEffect(() => {ratings()}, []);
  const ratings = async() => {
    const response = await fetch("./movies/ratings/"+movieId);
    let data = await response.json();
    // if no ratings have been posted yet, it will display "No user's ratings yet", if there are ratings, the average will be displayed
    if (data[0] === undefined){    
      setMovieRatings({_id: movieId, avgRating: t('description.noRatings')})
    }
    else{
      setMovieRatings(data[0])
    };
  };


  // Load user data from the server
  useEffect(() => {
    async function fetchUserData() {
      try {
        const [userResponse] = await Promise.all([
          fetch('./google/auth/user/').then((response) => response.json()),
        ]);
        if (userResponse && userResponse.user && userResponse.user.name) {
          setUserEmail(userResponse.user.email);
          setIsLogged(true);
        } else {
          setUserEmail('');
        }
      } catch (error) {
        setUserEmail('');
      }
    }
    fetchUserData();
  }, []);

  function addToWatchList(id) {
    try {
    fetch(`./watchlist/watchlist/${userID}`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        objectID: id
      })
    }).then(() => console.log('Added successfully'))
       .then((data()));
     } catch (error) {
       console.error(error);
     }
    
  }

  // Will send the new rating to the db
  const handleRating = (rate) => {
    console.log("rating set")
    setUserRating(rate)
    // stops the user from sending another rating by making the value readable only
    setReadOnly(true);
    const requestOptions = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ "rating": rate })
    };
    fetch('./movies/sendRating/'+movieId, requestOptions)
      .then(response => response.json())
      .then(data => console.log(data))
      .catch(error => {
        this.setState({ errorMessage: error.toString() });
        console.error('An error occured while sending the new rating', error);
    });
  }


return (
    <section className="movieDetailsPage">
      <header className="Nav-bar">
        <Nav />
      </header>
      <section className="movieDetails">
      {isLogged === true ? (<button className='addwatchlist-button' onClick={(e) => { addToWatchList(movieDetails._id)}} aria-label={`Add ${movieDetails.title} to watchlist`}>{t('description.addToWatchlist')}</button>) : ("")}
        <img className="moviePoster" src={movieDetails.imageUrl} alt="movie poster"/>
        <section className="writtenDetails">
          <h1 id='title'> {t('description.title')}: {movieDetails.title}</h1>
          <p> <b> {t('description.release')}: </b> {movieDetails.release_date}</p>
          <p> <b> {t('description.overview')}:</b> {movieDetails.overview}</p>
          <p> <b> {t('description.vote')}: </b> {movieDetails.vote_average} </p>
          <p> <b> {t('description.genre')}: </b> {movieDetails.genre} </p>
          <p> <b> {t('description.ratings')}: </b> {movieRatings.avgRating} </p>
          <Rating
            onClick={handleRating}
            ratingValue={userRating}
            readonly={readOnly}
            size={35}
            label
            transition
            fillColor='orange'
            emptyColor='white'
          />
          <br/>
          <button className='addwatchlist-button' onClick={(e) => { addToWatchList(movieDetails._id)}} aria-label={`Add ${movieDetails.title} to watchlist`}>{t('description.addToWatchlist')}</button>
        </section>
      </section>
    </section>
  );

}

export default MovieDetails;
