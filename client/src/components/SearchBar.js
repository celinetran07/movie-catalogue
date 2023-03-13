import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import '../SearchBar.css';
import { useNavigate } from 'react-router-dom';

function SearchBar() {
  const [input, setInput] = useState({
    movie: "",
  });
  const navigate = useNavigate();

  async function handleClick(event) {
    event.preventDefault();
    navigate('/results', {
      state: {
        movie: input.movie,
      }
    });
  };

  function handleChange(event) {
    const { name, value } = event.target;
    setInput((previousInput) => {
      return {
        ...previousInput,
        [name]: value,
      };
    });
  };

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
      </form>
    </div>
  );
}

export default SearchBar;

