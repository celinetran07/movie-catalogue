import React, { useState, useEffect } from "react";
import MovieCard from "../MovieCard";
import { useLocation } from "react-router";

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
    <div className="search_result">
      {Object.keys(output).map((image, index) => (
        <div key={index}>
          <MovieCard movie={output[image]} />
        </div>
      ))}
    </div>
  );
}

export default SearchResults;
