import logo from './logo.svg';
import './App.css';
import Carousel from './Carousel';

function App() {
  return (
    <div className="App">
      <Carousel show={6} infiniteLoop={true} />
    </div>
  );
}

export default App;
