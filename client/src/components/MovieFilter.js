import {useState, useEffect} from "react";
import Carousel from '../Carousel';

function MovieFilter(props) {
  const [moviesByGenre, setMoviesByGenre] = useState([]);
  const [carouselArray, setCarouselArray] = useState([[],[],[],[],[],[],[]]);

  const fetchMoviesByGenre = async(genre) => {
    const response = await fetch("./movies/filter/"+genre);
    let data = await response.json();
    const moviesSplit = [[],[],[],[],[],[],[]];
    for (let i=0; i<7; i++){
      for(let j=0; j<18; j++){
        if(data[i] !== undefined){
          moviesSplit[i][j] = data[Math.floor(Math.random() * data.length)].imageUrl; 
        }
      }
    }
    setCarouselArray(moviesSplit);
    // let a = 0;
    // let movieRow = new Array(18);
    // console.log("length" + data.length);
    // for (let i=0; i<data.length; i++){
    //   console.log(data[i].imageUrl);
    //   movieRow[i%18] = data[i].imageUrl;
    //   if(i%18 === 0){
    //     moviesSplit[a] = movieRow;
    //     movieRow = [];
    //     console.log("a" + a);
    //     a++;
    //   }
    // }
    setCarouselArray(moviesSplit);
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
      <div className="search_result">
        {carouselArray.map((movieArray) => <Carousel movies={movieArray} show={6} infiniteLoop={true} />)}
      </div>
    </div> 
  );
}

export default MovieFilter;
