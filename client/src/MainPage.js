import './App.css';
import { useState, useEffect } from 'react';
import Carousel from './Carousel';
import SearchMovie from './SearchBar';
import MovieFilter from './components/MovieFilter';
import MoviesSortedByVotes from './components/MoviesSortedByVotes';
import MoviesSortedByTitles from './components/MoviesSortedByTitles';

function MainPage() {
  const [allMovies, setAllMovies] = useState([]);
  const fetchMovies = async () => {
  try {
    const response = await fetch("./movies/movies/");
    const data = await response.json();
    setAllMovies(data);
  } catch (error) {
    console.error(error);
  }
}
useEffect(() => {
  fetchMovies();
}, []);


//Creating a 2d array that holds 7 arrays. 
const [carouselArray, setCarouselArray] = useState([[],[],[],[],[],[],[]]);

/**
 * Made a useEffect that populates a temp 2d array filled with random movies which is then used to populate the carouselArray prop
 */
useEffect(() => {
  const moviesSplit = [[],[],[],[],[],[],[]];
  for (let i=0; i<7; i++){
    for(let j=0; j<18; j++){
      if(allMovies[i] !== undefined){
        moviesSplit[i][j] = allMovies[Math.floor(Math.random() * allMovies.length)];
    }
    }
  }
    setCarouselArray(moviesSplit);
}, [allMovies]);

  return (
    <div className="App">
    <SearchMovie/>
     <MovieFilter></MovieFilter> 
     <MoviesSortedByVotes/>
     <MoviesSortedByTitles/>
    {carouselArray.map((movieArray) => <Carousel movies={movieArray} show={6} infiniteLoop={true} />)}
    </div>
  );
}


export default MainPage;
