import './App.css';
import MovieDetails from "./components/MovieDetails.js";
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import MainPage from './MainPage';
import SearchResults from './components/SearchResults.js';

/**
 * This is the main component that creates routes 
 * @returns React App Component with 2 routes: Main page(on localhost:8080/) and MovieDetails (on localhost:8080/details)
 * @author Amina Turdalieva
 */
function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route exact path='/' element={<MainPage/>} />
          <Route path='/details' element={<MovieDetails />} />
          <Route path='/results' element={<SearchResults />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
