import {useState} from "react";
import { useNavigate } from "react-router-dom";

let genres = [];

function MovieFilter() {
  // Amount of carousels that will be rendered.
  const NUM_CAROUSELS = 7;
  const [genreArray, setGenres] = useState([]);
  const navigate = useNavigate();

  const fetchMoviesByGenre = async(genre) => {
    const url = `./movies/filter/${genre}`;
    const response = await fetch(url);
    let data = await response.json();
    const moviesSplit = Array(NUM_CAROUSELS).fill().map(() => []);
    for (let i=0; i<NUM_CAROUSELS; i++){
      for(let j=0; j<18; j++){
        if(data[i] !== undefined){
          moviesSplit[i][j] = data[Math.floor(Math.random() * data.length)]; 
        }
      }
    }
    navigate("/filter", {
      state: {
        movies: moviesSplit,
        genre: genre,
      }
    });
  };
  
  // Async function used to get genres.
  (async () => {
      const url = `./movies/genres`;
      genres = await fetch(url);
      genres = await genres.json();
      // Update the displayed genres.
      setGenres(genres);
  })();

  async function handleClick(event) {
    event.preventDefault();
	  fetchMoviesByGenre(event.target.id);
  }
  
  return (
    <section className="filter-container">
      {genreArray.map((genre) =>
        <button
          key={genre}
          id={genre}
          onClick={handleClick}
          aria-label={`Filter movies by ${genre}`}>
          {genre}
        </button>
      )}
    </section>
  );
}

export default MovieFilter;
