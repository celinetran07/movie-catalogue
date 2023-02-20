import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
function SearchMovie() {
  const [input, setInput] = useState({
    movie: ""
  });
	const [output, setOutput] = useState([])

  
  async function handleClick(event) {
    event.preventDefault();
	  console.log(input.movie);

	  const url = new URL("http://localhost:8081/");
	  let response = await fetch(url);
	  let data = await response.json();
	  setOutput(data);

	  console.log("wat: "+ Object.values(data[1]));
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
			  {Object.values(output[0]).map((value, index) => {
        return (
          <div key={index}>
            <h2>{value}</h2>

            <hr />
          </div>
        );
      })} 
      </form>
    </div>
  );
}

export default SearchMovie;
