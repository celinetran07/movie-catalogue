import React, { useState, useEffect, Fragment } from 'react';
import Carousel from './Carousel';
import Nav from './Nav';


// used for static translation
const lngs = {
  en: { nativeName: 'English' },
  fr: { nativeName: 'Français' }, 
  ru: { nativeName: 'Русский' }, 
  ar: { nativeName: 'հայերեն' }
};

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
    <article className="content">
      <header className="Nav-bar">
        <Nav />
      </header>
      <main className="carousel-holder">      
        {carouselArray.map((movieArray, index) => (
          <Fragment key={index}>
            <Carousel movies={movieArray} show={6} infiniteLoop={true} />
          </Fragment>
        ))}
      </main>
    </article>
  );
}


export default MainPage;
