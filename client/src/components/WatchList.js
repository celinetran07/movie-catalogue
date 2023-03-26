import React, { useState, useEffect, Fragment } from "react";
import "../WatchList.css";
import MovieCard from "../MovieCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSquareCheck } from "@fortawesome/free-solid-svg-icons";

/**
 * This is the implementation of the watchlist. It will look through the API containing the user's watchlist movies and display its moviecards.
 * @returns React App Component containing the search form and a submit button.
 * @author Celine Tran
 */
function WatchList() {
  //fetches movies from search movies with word <man> as temporary sample
  const [output, setOutput] = useState([]);
  useEffect(() => {
    document.title = "WatchList";
    data();
  }, []);

  const data = async () => {
    try {
      const response = await fetch(`./movies/search/crazy`);
      let data = await response.json();
      setOutput(data);
    } catch (error) {
      console.error(error);
    }
  };

  function removeMovie(e, image) {
    e.preventDefault();
    console.log(image._id);
  }

  return (
    <Fragment>
      <header class="header">
        <h1>My WatchList</h1>
      </header>
      <main class="container">
        {output.length > 0 ? (
          <section class="movie-grid">
            {Object.keys(output).map((image) => (
              <article class="movie-card" key={image}>
                <button
                  class="remove-btn"
                  onClick={(e) => {
                    removeMovie(e, output[image]);
                  }}
                  aria-label="delete-button">
                    <FontAwesomeIcon icon="fa-light fa-square-check" />
                  <FontAwesomeIcon icon={faSquareCheck} />
                </button>
                <MovieCard movie={output[image]} />
              </article>
            ))}
          </section>
        ) : (
          <section class="no-movies">
            <h2>No movies in your watchlist, add some!</h2>
          </section>
        )}
      </main>
    </Fragment>
  );
}

export default WatchList;
