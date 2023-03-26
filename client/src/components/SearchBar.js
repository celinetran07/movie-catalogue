import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { useTranslation, Trans } from 'react-i18next';
import '../Styles/SearchResults.scss';
import { useNavigate } from 'react-router-dom';
/**
 * This is the implementation of the search bar. It will look through the API for the movie entered by the user on form submit.
 * @returns React App Component containing the search form and a submit button.
 * @author Celine Tran
 */
function SearchBar() {
  const { t, i18n} = useTranslation();

  const [input, setInput] = useState({
    movie: "",
  });
  const navigate = useNavigate();

  let fetchMovie = async (movie) => {
    try {
      const url = `./movies/search/${movie}`;
      let response = await fetch(url);
      let data = await response.json();

      navigate('/results', {
        state: {
          movies: data,
        }
      });

    } catch (error) {
      console.error(error)
    } 
	};

  async function handleClick(event) {
    event.preventDefault();
    fetchMovie(input.movie);
  };

  function handleChange(event) {
    const { name, value } = event.target;
    setInput((previousInput) => {
      return {
        ...previousInput,
        [name]: value,
      };
    });
  };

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
        <button className="search_button" onClick={handleClick} aria-label="search">
          <FontAwesomeIcon icon={faMagnifyingGlass} />
          </button>
      </form>
    </div>
  );
}

export default SearchBar;

