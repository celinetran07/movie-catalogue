import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import './SearchBar.css';
import Carousel from './Carousel';

function SearchMovie() {
  const [input, setInput] = useState({
    movie: "",
  });

  const [output, setOutput] = useState([]);

  const fetchMovie = async (movie) => {
	const url = new URL(`http://localhost:8081/search/${movie}`);
	let response = await fetch(url);
	let data = await response.json();
	  setOutput(data);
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
		{output.map(movies => (<Carousel movies={movies} show={6} infiniteLoop={true} />))}
        </div>
      </form>
    </div>
  );
}

export default SearchMovie;

