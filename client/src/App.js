import './App.css';
import MovieDetails from "./components/MovieDetails.js";
import {Routes, Route} from 'react-router';
import { BrowserRouter} from 'react-router-dom';
import MainPage from './MainPage';

/**
 * This is the main component that creates routes 
 * @returns React App Component with 2 routes: Main page(on localhost:8080/) and MovieDetails (on localhost:8080/details)
 * @author Amina Turdalieva
 */
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route exact path='/' element={<MainPage/>}/>
          <Route path='/details' element={<MovieDetails />}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
