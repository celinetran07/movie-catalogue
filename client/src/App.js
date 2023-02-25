import './App.css';
import { useState, useEffect } from 'react';
import Carousel from './Carousel';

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
  
  console.log(allMovies);
  
  return (
    <div className="App">
      <Carousel movies={allMovies} show={6} infiniteLoop={true} />
    </div>
  );
}

export default App;
