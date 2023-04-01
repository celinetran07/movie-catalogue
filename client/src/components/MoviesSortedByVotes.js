import React, { useState } from "react";
import '../Styles/Results.scss';
import { useTranslation } from 'react-i18next';
import { useNavigate } from "react-router-dom";

function MoviesSortedByVotes() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [input, ] = useState({
    movie: "",
  });

  const fetchMovie = async () => {
    try {
      const url = `./movies/sortVotes/`;
      let response = await fetch(url);
      let data = await response.json();

      navigate("/sort", {
        state: {
          movies: data,
          sort: t('description.sortVotes'),
          sortType: "vote",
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
    <button className='menu-buttons' onClick={handleClick} aria-label={t('description.sortVotes')}>
      {t('description.sortVotes')}
    </button>
  );
}

export default MoviesSortedByVotes;

