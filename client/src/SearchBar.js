import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import './SearchBar.css';
import MovieCard from './MovieCard';

function SearchMovie() {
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
      console.log("the data: " + data)
      const test1 = output.map((image,index) => image[index])
      console.log("the test2: " + test1)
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
          placeholder="Search..." 
          value={input.name}
          onChange={handleChange}
        />
        <button className="search_button" onClick={handleClick}>
          <FontAwesomeIcon icon={faMagnifyingGlass} />
        </button>
        <div className="search_result">
        { output.map((image) => <MovieCard movie={image} />)}
        </div>
      </form>
    </div>
  );
}

export default SearchMovie;

