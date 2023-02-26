import logo from './logo.svg';
import './App.css';
import { useState } from 'React';
import Carousel from './Carousel';

function App() {
  const [allMovies, setAllMovies] = useState([]);
  const fetchMovies = async () => {
    let response = await fetch("");
    let data = await response.json();
    setAllMovies(data);
  }
  return (
    <div className="App">
      <Carousel show={6} infiniteLoop={true} />
    </div>
  );
}

export default App;
