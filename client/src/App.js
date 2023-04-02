import "./App.css";
import MainPage from "./components/MainPage";
import WatchList from "./components/WatchList";
import MovieDetails from "./components/MovieDetails.js";
import SearchResults from "./components/SearchResults.js";
import FilterResults from "./components/FilterResults.js";
import MovieSortedResults from "./components/MovieSortedResults";
import { Route, Routes } from "react-router-dom";
import Nav from "./components/Nav.js";
import { useState } from 'react';


/**
 * This is the main component that creates routes
 * @returns React App Component with all routes within website such as Main page(on localhost:8080/), MovieDetails(on localhost:8080/details), etc.
 * @author Amina Turdalieva, Celine Tran
 */
function App() {
  const [color, setColor] = useState('');
  function CallBacks(colorTheme) {
    setColor(colorTheme);
  }
  return (
    <>
      <div className="App">
        <header className="Nav-bar">
          <Nav handleCallbacks={CallBacks} />
        </header>
        <Routes>
          <Route exact path="/" element={<MainPage colorTheme={color} />} />
          <Route path="/details" element={<MovieDetails colorTheme={color} />} />
          <Route path="/results" element={<SearchResults colorTheme={color} />} />
          <Route path="/watchlist" element={<WatchList colorTheme={color} />} />
          <Route path="/filter" element={<FilterResults colorTheme={color} />} />
          <Route path="/sort" element={<MovieSortedResults colorTheme={color} />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
