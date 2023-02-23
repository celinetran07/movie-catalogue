import './App.css';
import SearchMovie from './SearchBar';
import MovieDetails from './components/MovieDetails';

function App() {
  return (
    <div className="App">
      <SearchMovie/>
      <header className="App-header">
        <MovieDetails/>
      </header>
    </div>
  );
}

export default App;
