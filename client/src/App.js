import './App.css';
import { useState, useEffect } from 'react';
import Carousel from './Carousel';
import SearchMovie from './SearchBar';

function App() {
  const [allMovies, setAllMovies] = useState([]);
  const fetchMovies = async () => {
  try {
    const response = await fetch("http://localhost:8080/movies/movies/");
    const data = await response.json();
    setAllMovies(data);
    console.log(typeof(allMovies));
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
  console.log(allMovies[0])
  for (let i=0; i<18; i++){
    //moviesSplit[i] = Object.entries(allMovies[i]);
    //Math.random(9827)
    //console.log("AAAAAAAAAAAAAAA" + moviesSplit[i]);
  }
    setCarouselOne(moviesSplit);
}, [allMovies]);

  return (
    <div className="App">
      <SearchMovie/>
      <Carousel movies={allMovies} show={6} infiniteLoop={true} />
    </div>
  );
}

export default App;
