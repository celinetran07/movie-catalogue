import {useState, useEffect} from "react";

function MovieDetails(props) {
  const [movieDetails, setMovieDetails] = useState([]);

  useEffect(() => {data()}, []);
  const data = async() => {
    const response = await fetch("/details/The Batman");
    console.log(response);
    console.log(await response.title);
    setMovieDetails(await response.json());
  }
  
  return (
    <div className="movieDetails">
      
    </div> 
  );
}

export default MovieDetails;
