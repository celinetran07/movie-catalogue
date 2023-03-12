import './App.css';
import { useState, useEffect } from 'react';
import Carousel from './Carousel';
import SearchMovie from './SearchBar';
import { GoogleLogin } from '@react-oauth/google';


function App() {
  const [allMovies, setAllMovies] = useState([]);
  const [username, setUserName] = useState("");

  const fetchMovies = async () => {
    try {
      const response = await fetch("./movies/movies/");
      const data = await response.json();
      setAllMovies(data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchUser = async () => {
    try {
      const response = await fetch("./auth/user/");
      const data = await response.json();
      if (data && data.user && data.user.name) {
        setUserName(data.user.name);
      } else {
        setUserName("");
      }
    } catch (error) {
      console.error(error);
      setUserName("");
    }
  };

  useEffect(() => {
    fetchMovies();
    fetchUser();
  }, []);

  const handleLogin = async (googleData) => {
    const res = await fetch("./auth/", {
      method: "POST",
      body: JSON.stringify({
        token: googleData.credential,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await res.json();
    setUserName(data.user.name);
  };

  const handleError = (error) => {
    console.log(error);
  };

  const handleLogout = async () => {
    await fetch("./logout/");
    setUserName("");
  };

  const protectedRoute = async () => {
    const response = await fetch("./protected/");
    if (response.status === 200) {
      alert("You are authorized to see this!");
    } else if (response.status === 401) {
      alert("You are not authorized to see this!");
    } else {
      alert("Something went wrong!");
    }
  };

  return (
    <>
      <div className="App">
        <h2>Welcome {username ? username : "Anonymous"}</h2>
        {!username && (
          <GoogleLogin
            clientId="YOUR_CLIENT_ID_HERE"
            buttonText="Login"
            onSuccess={handleLogin}
            onFailure={handleError}
            cookiePolicy={"single_host_origin"}
            responseType="code,token"
            scope="https://www.googleapis.com/auth/userinfo.profile"
          >
          </GoogleLogin>
        )}
        <button onClick={handleLogout}>Logout</button>
        <button onClick={protectedRoute}>Test protected</button>
        <h2> Hello </h2>
      </div>
      <div className="App">
        <SearchMovie />
        {allMovies.map((movies) => (
          <Carousel key={movies.id} movies={movies} show={6} infiniteLoop={true} />
        ))}
      </div>
    </>
  );
}

export default App;
