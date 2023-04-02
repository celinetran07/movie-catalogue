import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";
import "../Styles/Results.scss";
import { useNavigate } from "react-router-dom";
/**
 * This is the implementation of the search bar. It will look through the API for the movie entered by the user on form submit.
 * @returns React App Component containing the search form and a submit button.
 * @author Celine Tran
 */
function SearchBar(props) {
  const { t } = useTranslation();
  const [input, setInput] = useState({
    movie: "",
  });
  const navigate = useNavigate();

  let fetchMovie = async (movie) => {
    try {
      const url = `./filter/search/${movie}`;
      let response = await fetch(url);
      let data = await response.json();

      navigate("/results", {
        state: {
          movies: data,
        },
      });
    } catch (error) {
      console.error(error);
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
    <form className="search">
      <div className="search_wrapper">
        <input
          type="text"
          name="movie"
          id="search"
          className={`search_input ${props.color}`}
          value={input.name}
          onChange={handleChange}
          placeholder={t("description.search")}
        />
        <button
          className={`search_button ${props.color}`}
          onClick={handleClick}
          aria-label="search">
          <FontAwesomeIcon icon={faMagnifyingGlass} />
        </button>
      </div>
    </form>
  );
}

export default SearchBar;
