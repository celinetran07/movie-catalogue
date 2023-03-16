import React, { useState, useEffect } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import Carousel from './Carousel';
import Nav from './Nav';
import './Styles/MainPage.scss';

function MainPage() {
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
        <div className="carousel-content">      
        {carouselArray.map((movieArray) => (
          <Carousel movies={movieArray} show={6} infiniteLoop={true} />
        ))}
          </div>
      </div>
  );
}


export default MainPage;
