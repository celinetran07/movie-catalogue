import './App.css';
import { useState, useEffect } from 'react';
import Carousel from './Carousel';
import SearchMovie from './SearchBar';
import MovieFilter from './components/MovieFilter';
import WatchList from './components/WatchList'

function App() {
  const [allMovies, setAllMovies] = useState([]);
  const fetchMovies = async () => {
  try {
    const response = await fetch("http://localhost:8080/movies/movies/");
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
        moviesSplit[i][j] = allMovies[Math.floor(Math.random() * 9827)];
    }
    }
  }
    setCarouselArray(moviesSplit);
}, [allMovies]);

  return (
    <div className="App">
      <WatchList/>
      <SearchMovie/>
      <MovieFilter></MovieFilter>
      {carouselArray.map((movieArray) => <Carousel movies={movieArray} show={6} infiniteLoop={true} />)}
    </div>
  );
}

export default App;
