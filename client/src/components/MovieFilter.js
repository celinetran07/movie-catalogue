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
      <button id="action" onClick={handleClick}> Action </button>
      <button id="adventure" onClick={handleClick}> Adventure </button>
      <button id="animation" onClick={handleClick}> Animation </button>
      <button id="comedy" onClick={handleClick}> Comedy </button>
      <button id="crime" onClick={handleClick}> Crime </button>
      <button id="drama" onClick={handleClick}> Drama </button>
      <button id="family" onClick={handleClick}> Family </button>
      <button id="fanstasy" onClick={handleClick}> Fantasy </button>
      <button id="history" onClick={handleClick}> History </button>
      <button id="horror" onClick={handleClick}> Horror </button>Y
      <button id="music" onClick={handleClick}> Music </button>
      <button id="mystery" onClick={handleClick}> Mystery </button>
      <button id="romance" onClick={handleClick}> Romance </button>
      <button id="science fiction" onClick={handleClick}> Science Fiction </button>
      <button id="thriller" onClick={handleClick}> Thriller </button>
      <button id="war" onClick={handleClick}> War </button>
      <button id="western" onClick={handleClick}> Western </button>
      <div className="search_result">
		    {moviesByGenre.map(movies => (<Carousel movies={movies} show={6} infiniteLoop={true} />))}
      </div>
    </div> 
  );
}

export default MovieFilter;
