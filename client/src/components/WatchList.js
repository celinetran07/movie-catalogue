import React, { useState, useEffect } from "react";
import "../Styles/WatchList.scss";
import MovieCard from "../MovieCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSquareXmark } from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';

/**
 * This is the implementation of the watchlist. It will look through the API containing the user's watchlist movies and display its moviecards.
 * @returns React App Component containing the search form and a submit button.
 * @author Celine Tran, Harout Dabbaghian
 */
function WatchList(props) {
  const [output, setOutput] = useState([]);
  const { t } = useTranslation();
  const email = useLocation()
  const { userID } = email.state;


  useEffect(() => {
    document.title = t('description.watchlist');
    data();
  }, []);

  const data = async () => {
    try {
      const response = await fetch(`./watchlist/watchlist/${userID}`);
      let data = await response.json();
      setOutput(data);
    } catch (error) {
      console.error(error);
    }
  };

  async function removeMovie(e, image) {
    try {
      fetch(`./watchlist/watchlist/${userID}`, {
        method: 'DELETE',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          objectID: image._id
        })
      }).then(() => console.log('Delete successful'))
        .then((data()));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <article className={`watchlist-page ${props.colorTheme}`}>
      <header className="header">
        <h1>{t('description.myWatchList')}</h1>
      </header>
      <main className="container">
        {output.length > 0 ? (
          <section className="movie-grid">
            {Object.keys(output).map((image) => (
              <article className="movie-card" key={image}>
                <button
                  className="remove-btn"
                  onClick={(e) => {
                    removeMovie(e, output[image]);
                  }}
                  aria-label="delete-button">
                  <FontAwesomeIcon icon={faSquareXmark} />
                </button>
                <MovieCard movie={output[image]} />
              </article>
            ))}
          </section>
        ) : (
          <section className="no-movies">
            <h2>{t('description.noMoviesWatchlist')}</h2>
          </section>
        )}
      </main>
    </article>
  );
}

export default WatchList;
