import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import '../SearchBar.scss';
import MovieCard from '../MovieCard';
import { useTranslation, Trans } from 'react-i18next';


function MoviesSortedByTitles() {
  const { t, i18n} = useTranslation();

  const [input, setInput] = useState({
    movie: "",
  });

  const [output, setOutput] = useState([]);

  const fetchMovie = async () => {
    try {
      const url = `./movies/sortTitles/`;
      let response = await fetch(url);
      let data = await response.json();
      setOutput(data);
    } catch (error) {
      console.error(error)
    } 
	};
	
  async function handleClick(event) {
    event.preventDefault();
	  fetchMovie(input.movie);
  }

  return (
    <div>
      <button onClick={handleClick}> {t('description.sortTitle')} </button>
      <div className="search_result">
        {Object.keys(output).map((image, index) =>
          (<div key={index}>
            <MovieCard movie={output[image]} />
            <p> Title {output[image].title}</p>
            </div>))}
        </div>
      </div>
  );
}

export default MoviesSortedByTitles;

