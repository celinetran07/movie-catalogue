import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import "../WatchList.css";

function WatchList() {
  const [watchListMovies, setWatchListMovies] = useState([]);

  // [{"imageUrl":"https://image.tmdb.org/t/p/original/z0HOfkCxd3QhEUfC3tR0s6U4ajp.jpg","title":"The Remaining"},{"imageUrl":"https://image.tmdb.org/t/p/original/9vTf02WXyldeKN4kfwZRwwI4XbG.jpg","title":"Mainstream"},{"imageUrl":"https://image.tmdb.org/t/p/original/fz9QrK7OF4EoQbdSO8KSPgJWiZB.jpg","title":"Allan Quatermain and the Lost City of Gold"},{"imageUrl":"https://image.tmdb.org/t/p/original/tzg5AEEu1T7nFOCq4gKbGBObhdk.jpg","title":"The Main Event"}]
  
  const fetchWatchList = async (movie) => {
    const url = `some path to watchlist api`;
    let response = await fetch(url);
    let data = await response.json();
    setWatchListMovies(data);
  };

  return (
    <div>
      <p>Hello!</p>
    </div>
  );
}

export default WatchList;
