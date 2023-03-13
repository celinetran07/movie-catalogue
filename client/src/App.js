import "./App.css";
import MainPage from "./MainPage";
import WatchList from "./components/WatchList";
import MovieDetails from "./components/MovieDetails.js";
import SearchResults from "./components/SearchResults.js";
import { Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";

/**
 * This is the main component that creates routes
 * @returns React App Component with all routes within website:
 * Main page(on localhost:8080/), MovieDetails(on localhost:8080/details), SearchResult( localhost:8080/results), WatchList( localhost:8080/watchlist)
 * @author Amina Turdalieva, Celine Tran
 */
function App() {
  return (
    <>
      <NavBar />
      <div className="App">
        <Routes>
          <Route exact path="/" element={<MainPage />} />
          <Route path="/details" element={<MovieDetails />} />
          <Route path="/results" element={<SearchResults />} />
          <Route path="/watchlist" element={<WatchList />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
