import React, { useState, useEffect } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import Carousel from './Carousel';
import SearchMovie from './SearchBar';
import MovieFilter from './components/MovieFilter';
import MoviesSortedByVotes from './components/MoviesSortedByVotes';
import MoviesSortedByTitles from './components/MoviesSortedByTitles';
import { useTranslation, Trans } from 'react-i18next';

// used for static translation
const lngs = {
  en: { nativeName: 'English' },
  fr: { nativeName: 'French' }
};

function MainPage() {
  const { t, i18n} = useTranslation();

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


  const fetchUser = async () => {
    try {
      const response = await fetch('./google/auth/user/');
      const data = await response.json();
      if (data && data.user && data.user.name) {
        setUserName(data.user.name);
      } else {
        setUserName('');
      }
    } catch (error) {
      setUserName('');
    }
  };

  
  useEffect(() => {
    fetchMovies();
    fetchUser();
  }, []);

  const handleLogin = async (googleData) => {
    const res = await fetch('./google/auth/', {
      method: 'POST',
      body: JSON.stringify({
        token: googleData.credential,
      }),
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    setUserName(data.user.name);
  };

  const handleError = (error) => {
    console.log(error);
  };

  const handleLogout = async () => {
    await fetch('./google/logout/');
    setUserName('');
  };

  const protectedRoute = async () => {
    const response = await fetch('./google/protected/');
    if (response.status === 200) {
      alert('You are authorized to see this!');
    } else if (response.status === 401) {
      alert('You are not authorized to see this!');
    } else {
      alert('Something went wrong!');
    }
  };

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
    <><>
      <div className="App">
        <div>
            {Object.keys(lngs).map((lng) => (
              <button key={lng} style={{ fontWeight: i18n.resolvedLanguage === lng ? 'bold' : 'normal' }} type="submit" onClick={() => i18n.changeLanguage(lng)}>
                {lngs[lng].nativeName}
              </button>
            ))}
        </div>
        {/* Testing language translation with  */}
        {/* <p>
          <Trans i18nKey="description.part1">
            Edit <code>src/App.js</code> and save to reload.
          </Trans>
        </p>
        {t('description.part2')} */}
        <h2> {t('description.part3')} {username ? username : 'Anonymous'}</h2>
        {!username && (
          <GoogleLogin
            buttonText="Login"
            onSuccess={handleLogin}
            onFailure={handleError}
            cookiePolicy={"single_host_origin"}
            responseType="code,token"
            scope="https://www.googleapis.com/auth/userinfo.profile"
          >
          </GoogleLogin>
        )}
        <button onClick={handleLogout}> {t('description.part4')} </button>
        <button onClick={protectedRoute}>Test protected</button>
        <h2> {t('description.part1')} </h2>
      </div></><div className="App">
        <SearchMovie />
        <MovieFilter />
        <MoviesSortedByVotes />
        <MoviesSortedByTitles />
        {carouselArray.map((movieArray) => (
          <Carousel movies={movieArray} show={6} infiniteLoop={true} />
        ))}
      </div></>
  );
}


export default MainPage;
