import { useNavigate } from "react-router-dom";

function MovieFilter() {
  const navigate = useNavigate();

  const fetchMoviesByGenre = async(genre) => {
    const response = await fetch("./movies/filter/"+genre);
    let data = await response.json();
    const moviesSplit = [[],[],[],[],[],[],[]];
    for (let i=0; i<7; i++){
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
      <button id="horror" onClick={handleClick}> Horror </button>
      <button id="music" onClick={handleClick}> Music </button>
      <button id="mystery" onClick={handleClick}> Mystery </button>
      <button id="romance" onClick={handleClick}> Romance </button>
      <button id="science fiction" onClick={handleClick}> Science Fiction </button>
      <button id="thriller" onClick={handleClick}> Thriller </button>
      <button id="war" onClick={handleClick}> War </button>
      <button id="western" onClick={handleClick}> Western </button>
    </div> 
  );
}

export default MovieFilter;
