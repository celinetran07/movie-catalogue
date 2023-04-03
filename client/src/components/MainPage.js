import React, { useState, useEffect, Fragment } from 'react';
import Carousel from './Carousel';
import '../Styles/MainPage.scss';


/**
 * Displays all the carousels and performs the fetch that passes the props of the movies to the
 * carousel
 * @param {*} props 
 * @returns 
 * @author Mate
 */
function MainPage(props) {
  const [allMovies, setAllMovies] = useState([]);
  const fetchMovies = async () => {
    try {
      const response = await fetch('./movies');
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
    <article className={`content ${props.colorTheme}`}>
      <main className="carousel-holder">
        {carouselArray.map((movieArray, index) => (
          <Fragment key={index}>
            <Carousel movies={movieArray} show={6} />
          </Fragment>
        ))}
      </main>
    </article>
  );
}


export default MainPage;
