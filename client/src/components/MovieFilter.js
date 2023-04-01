import {useState, useEffect} from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/FilterButtons.scss";
let genres = [];

function MovieFilter() {
  // Amount of carousels that will be rendered.
  const NUM_CAROUSELS = 7;
  const [genreArray, setGenres] = useState([]);
  const navigate = useNavigate();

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
    navigate("/filter", {
      state: {
        movies: moviesSplit,
        genre: genre,
      }
    });
  };
  
  useEffect(() => {
    // Async function used to get genres.
    async function fetchData() {
      genres = await fetch("./movies/genres");
      genres = await genres.json();
      // Update the displayed genres.
      setGenres(genres);
    }
    fetchData()
  }, [])


  async function handleClick(event) {
    event.preventDefault();
	  fetchMoviesByGenre(event.target.id);
  }
  
  return (
    <section className="filter-container">
        {genreArray.map((genre) =>
          <button
              className='menu-buttons'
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
