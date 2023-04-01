import {useState, useEffect} from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/FilterButtons.scss";

/**
 * This component filters all movies by genre and displays them within button tags. When the buttons are clicked, it redirects to a seperate page.
 * @returns React MovieFilter Component 
 * @author Amina Turdalieva, Mathieu Laramée Pelosse, Celine Tran
 */
function MovieFilter() {
  // Amount of carousels that will be rendered.
  const NUM_CAROUSELS = 7;
  const [genreArray, setGenres] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchGenres() {
      try {
        const response = await fetch("./movies/genres");
        const data = await response.json();
        setGenres(data);
      } catch (error) {
        console.error(error);
      }
    }
    fetchGenres();
  }, []);

  const fetchMoviesByGenre = async (genre) => {
    const url = `./filter/movie/${genre}`;
    try {
      const response = await fetch(url);
      const data = await response.json();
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
    } catch (error) {
      console.error(error);
    }
  };
  
  const handleClick = (event) => {
    event.preventDefault();
    const { id } = event.target;
    fetchMoviesByGenre(id);
  };
  
  return (
    <section className="filter-container">
        {genreArray.map((genre) =>
          <button
            className='menu-buttons'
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
