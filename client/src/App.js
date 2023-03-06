import './App.css';
import { useState, useEffect } from 'react';
import Carousel from './Carousel';
import SearchMovie from './SearchBar';
import MovieFilter from './components/MovieFilter';

function App() {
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
  
  
  return (
    <div className="App">
      <SearchMovie/>
      <MovieFilter></MovieFilter>
      {allMovies.map(movies => (<Carousel movies={movies} show={6} infiniteLoop={true} />))}
    </div>
  );
}

export default App;
