import './App.css';
import { useState, useEffect } from 'react';
import Carousel from './Carousel';
import SearchMovie from './SearchBar';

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
  
const [carouselOne, setCarouselOne] = useState([]);
const [carouselTwo, setCarouselTwo] = useState([]);
const [carouselThree, setCarouselThree] = useState([]);
const [carouselFour, setCarouselFour] = useState([]);
const [carouselFive, setCarouselFive] = useState([]);
const [carouselSix, setCarouselSix] = useState([]);
const [carouselSeven, setCarouselSeven] = useState([]);

useEffect(() => {
  const moviesSplit = [];
  for (let i=0; i< 18; i++){
    moviesSplit[i] = allMovies[Math.random((9827))];
  }
  setCarouselOne = moviesSplit;
}, []);

  return (
    <div className="App">
      <SearchMovie/>
      <Carousel movies={carouselOne} show={6} infiniteLoop={true} />
    </div>
  );
}

export default App;
