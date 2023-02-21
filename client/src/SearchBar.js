import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
function SearchMovie() {
  const [input, setInput] = useState({
    movie: ""
  });
	const [output, setOutput] = useState([]);

	
  
	async function handleClick(event) {
		event.preventDefault();

		const fetchMovie = fetch(`http://localhost:8081/search/${input.movie}`);
		console.log(`http://localhost:8081/search/${input.movie}`)
		fetchMovie.then(response => {
			return response.json();
		}).then(data => {
			setOutput(data);
			console.log("data: " + data)
			console.log("what is this" + output)});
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
			  { 
    Object.keys(output).map((title, i) => (
        <li className="travelcompany-input" key={i}>
            <span className="input-label">{ title[i] }</span>
        </li>
    ))
}  
      </form>
    </div>
  );
}

export default SearchMovie;
