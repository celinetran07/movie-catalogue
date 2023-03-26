import React, { useState, useEffect, Fragment } from "react";
import "../WatchList.css";
import MovieCard from "../MovieCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSquareXmark } from "@fortawesome/free-solid-svg-icons";

/**
 * This is the implementation of the watchlist. It will look through the API containing the user's watchlist movies and display its moviecards.
 * @returns React App Component containing the search form and a submit button.
 * @author Celine Tran
 */
function WatchList() {
  //fetches movies from search movies with word <man> as temporary sample
  const [output, setOutput] = useState([]);
  useEffect(() => {
    document.title = 'WatchList';
    data();
  }, []);
  
  const data = async () => {
    try {
      const response = await fetch(`./movies/search/man`);
      let data = await response.json();
      setOutput(data);
    } catch (error) {
      console.error(error);
    }
  };

  function removeMovie(e, image) {
    e.preventDefault();
    console.log(image._id);
    
  };

  return (
    <div className="movie-page">
      <div className="container">
        <div className="header">
          <h1>My WatchList</h1>
        </div>
      {output.length > 0 ? (
        <div className="movie-grid" >
          {Object.keys(output).map((image) => (
            <div className="btn-movie" key={image}>
              <button className="remove-btn" onClick={(e) => {removeMovie(e,output[image])}} aria-label="delete-button">
                <FontAwesomeIcon icon={faSquareXmark} />
              </button>
              <MovieCard movie={output[image]} />
            </div>
          ))}
        </div>
      ) : (
        <h2 className="no_movies"> No movies in your watchlist, add some! </h2>
        )}
        </div>
    </div>
  );
}

export default WatchList;
