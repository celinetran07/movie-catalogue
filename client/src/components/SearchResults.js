import React, { useState, useEffect } from "react";
import MovieCard from "../MovieCard";
import { useLocation } from "react-router";
import "../SearchBar.css";

function SearchResults() {
  const [output, setOutput] = useState([]);
  const location = useLocation();
  const movie = location.state?.movie;

  useEffect(() => {
    data();
  }, []);
  const data = async () => {
    try {
      const response = await fetch(`./movies/search/${movie}`);
      let data = await response.json();
      setOutput(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="movie-page">
      <div className="container">
        <div className="header">
          <h1>Search Results</h1>
        </div>
        {output.length > 0 ? (
          <div className="movie-grid">
            {Object.keys(output).map((image, index) => (
              <div key={index}>
                <MovieCard movie={output[image]} />
              </div>
            ))}
          </div>
        ) : (
          <h2 className="no-movies">No Movies Found</h2>
        )}
      </div>
    </div>
  );
}

export default SearchResults;
