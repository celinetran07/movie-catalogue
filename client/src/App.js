import './App.css';
import SearchMovie from './SearchBar';
import MovieDetails from './components/MovieDetails';
import { useState } from 'react';
import React from 'react';
import Carousel from './Carousel';

function App() {
  const [allMovies, setAllMovies] = useState([]);
  const fetchMovies = async () => {
    let response = await fetch("");
    let data = await response.json();
    setAllMovies(data);
  }
  return (
    <div className="App">
      <SearchMovie/>
      <header className="App-header">
        <MovieDetails/>
      </header>
      <Carousel show={6} infiniteLoop={true} />
    </div>
  );
}

export default App;
