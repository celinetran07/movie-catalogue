import React, { useState, useEffect, Fragment } from 'react';
import Carousel from './Carousel';
import Nav from './Nav';


function MainPage() {
  

  const [username, setUserName] = useState('');
  const [allMovies, setAllMovies] = useState([]);

  const fetchMovies = async () => {
    try {
      const response = await fetch('./movies/movies/');
      const data = await response.json();
      setAllMovies(data);
    } catch (error) {
      console.error(error);
    }
  };
  
  useEffect(() => {
    document.title = "MovyBox";
    fetchMovies();
  }, []);

  const [carouselArray, setCarouselArray] = useState([[], [], [], [], [], [], []]);


  useEffect(() => {
    const moviesSplit = [[], [], [], [], [], [], []];
    for (let i = 0; i < 7; i++) {
      for (let j = 0; j < 18; j++) {
        if (allMovies[i] !== undefined) {
          moviesSplit[i][j] = allMovies[Math.floor(Math.random() * allMovies.length)];
        }
      }
    }
    setCarouselArray(moviesSplit);
  }, [allMovies]);

  return (
    <div className="content">
        <div className="Nav-bar">
          <Nav />
        </div>
        <div className="carousel-holder">      
        {carouselArray.map((movieArray, index) => (
          <Fragment key={index}>
            <Carousel movies={movieArray} show={6} infiniteLoop={true} />
          </Fragment>
        ))}
          </div>
      </div>
  );
}


export default MainPage;
