import React, { useState } from "react";
import axios from "axios";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faMagnifyingGlass} from "@fortawesome/free-solid-svg-icons"
function SearchMovie() {
  const [input, setInput] = useState({
    movie: ""
  });

  
  async function handleClick(event) {
    event.preventDefault();
    console.log(input);

    // axios
    //   .post("http://localhost:8080/prototype/post/comment", {
    //     movie: input.movie
    //   })
    //   .then(function (response) {
    //     console.log(response);
	//   });
	  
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
		  id = "search"
		  type="text"
          placeholder="Search..."
          value={input.name}
          onChange={handleChange}
        />
			  <button className="search_button" onClick={handleClick}>
			  <FontAwesomeIcon icon={faMagnifyingGlass}/>
			  </button>
			  
      </form>
    </div>
  );
}

export default SearchMovie;
