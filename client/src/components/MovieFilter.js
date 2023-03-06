import {useState, useEffect} from "react";
import Carousel from '../Carousel';

function MovieFilter(props) {
  const [moviesByGenre, setMoviesByGenre] = useState([]);

  const fetchMoviesByGenre = async(genre) => {
    const response = await fetch("./movies/filter/"+genre);
    let data = await response.json();
    setMoviesByGenre(data);
  };

  async function handleClick(event) {
    event.preventDefault();
	  fetchMoviesByGenre(event.target.id);
  }
  
  return (
    <div className="moviesFiltered">
      {/* <button className="removeButton" onClick={(event) => props.closeDetails(event)}>
        X
      </button> */}
      <button id="comedy" onClick={handleClick}> Comedy </button>
      <button id="thriller" onClick={handleClick}> Thriller </button>
      <button id="action" onClick={handleClick}> Action </button>
      <div className="search_result">
		{moviesByGenre.map(movies => (<Carousel movies={movies} show={6} infiniteLoop={true} />))}
        </div>
    </div> 
  );
}

export default MovieFilter;
