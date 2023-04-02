import "./App.css";
import MainPage from "./MainPage";
import WatchList from "./components/WatchList";
import MovieDetails from "./components/MovieDetails.js";
import SearchResults from "./components/SearchResults.js";
import FilterResults from "./components/FilterResults.js";
import MovieSortedResults from "./components/MovieSortedResults";
import { Route, Routes } from "react-router-dom";
import Nav from './Nav';


/**
 * This is the main component that creates routes
 * @returns React App Component with all routes within website such as Main page(on localhost:8080/), MovieDetails(on localhost:8080/details), etc.
 * @author Amina Turdalieva, Celine Tran
 */
function App() {
  return (
    <>
      <div className="App">
        <header className="Nav-bar">
          <Nav />
        </header>
        <Routes>
          <Route exact path="/" element={<MainPage />} />
          <Route path="/details" element={<MovieDetails />} />
          <Route path="/results" element={<SearchResults />} />
          <Route path="/watchlist" element={<WatchList />} />
          <Route path="/filter" element={<FilterResults />} />
          <Route path="/sort" element={<MovieSortedResults />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
