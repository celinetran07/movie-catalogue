import {useState} from "react";
import Carousel from '../Carousel';

let genres = [];

function MovieFilter() {
  // Amount of carousels that will be rendered.
  const NUM_CAROUSELS = 7;

  const [carouselArray, setCarouselArray] = useState(Array(NUM_CAROUSELS).fill([]));
  const [genreArray, setGenres] = useState([]);

  const fetchMoviesByGenre = async(genre) => {
    const response = await fetch("./movies/filter/"+genre);
    let data = await response.json();
    const moviesSplit = Array(NUM_CAROUSELS).fill().map(() => []);
    for (let i=0; i<NUM_CAROUSELS; i++){
      for(let j=0; j<18; j++){
        if(data[i] !== undefined){
          moviesSplit[i][j] = data[Math.floor(Math.random() * data.length)]; 
        }
      }
    }
    setCarouselArray(moviesSplit); 
  };
  
  // Async function used to get genres.
  (async () => {
    if (genres.length === 0) {
      genres = await fetch("./movies/genres");
      genres = await genres.json();
      // Update the displayed genres.
      setGenres(genres);
    }
  })();

  async function handleClick(event) {
    event.preventDefault();
	  fetchMoviesByGenre(event.target.id);
  }
  
  return (
    <div className="moviesFiltered">
      {genreArray.map((genre) => <button id={genre} onClick={handleClick}> {genre} </button>)}
      <div className="search_result">
        {carouselArray.map((movieArray) => <Carousel movies={movieArray} show={6} infiniteLoop={true} />)}
      </div>
    </div> 
  );
}

export default MovieFilter;
