import React, { useState } from "react";
import '../Styles/SearchBar.scss';
import { useTranslation } from 'react-i18next';
import { useNavigate } from "react-router-dom";
import "../Styles/FilterButtons.scss";

function MoviesSortedByTitles() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [input, ] = useState({
    movie: "",
  });

  const fetchMovie = async () => {
    try {
      const url = `./filter/sortTitles/`;
      let response = await fetch(url);
      let data = await response.json();

      navigate("/sort", {
        state: {
          movies: data,
          sort: t('description.sortTitle'),
          sortType: "title",
        }
      });

    } catch (error) {
      console.error(error)
    } 
	};
	
  async function handleClick(event) {
    event.preventDefault();
	  fetchMovie(input.movie);
  }

  return (
    <button className='menu-buttons' onClick={handleClick} aria-label={t('description.sortTitle')}>
      {t('description.sortTitle')}
    </button>
  );
}

export default MoviesSortedByTitles;

