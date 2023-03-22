import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import './SearchBar.css';
import MovieCard from './MovieCard';
import { useTranslation, Trans } from 'react-i18next';

function SearchMovie() {
  const { t, i18n} = useTranslation();

  const [input, setInput] = useState({
    movie: "",
  });

  const [output, setOutput] = useState([]);

  const fetchMovie = async (movie) => {
    try {
      const url = `./movies/search/${movie}`;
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

  function handleChange(event) {
    const { name, value } = event.target;
    setInput((previousInput) => {
      return {
        ...previousInput,
        [name]: value,
      };
    });
  }

  return (
    <div>
      <form className="search">
        <input
          name="movie"
          className="search_input"
          id="search"
          type="text"
          placeholder={t('description.search')}
          value={input.name}
          onChange={handleChange}
        />
        <button className="search_button" onClick={handleClick}>
          <FontAwesomeIcon icon={faMagnifyingGlass} />
        </button>
        <div className="search_result">
          {Object.keys(output).map((image, index) =>
            (<div key={index}>
            <MovieCard movie={output[image]} />
            </div>))}
        </div>
      </form>
    </div>
  );
}

export default SearchMovie;

