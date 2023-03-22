import SearchBar from './components/SearchBar';
import MovieFilter from './components/MovieFilter';
import MoviesSortedByVotes from './components/MoviesSortedByVotes';
import MoviesSortedByTitles from './components/MoviesSortedByTitles';
import './Styles/Nav.scss';
import React, { useState, useEffect } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { Link } from "react-router-dom";


function Nav() {
    const [username, setUserName] = useState('');
      const fetchUser = async () => {
    try {
      const response = await fetch('./google/auth/user/');
      const data = await response.json();
      if (data && data.user && data.user.name) {
        setUserName(data.user.name);
      } else {
        setUserName('');
      }
    } catch (error) {
      setUserName('');
    }
  };

  
  useEffect(() => {
    fetchUser();
  }, []);

  const handleLogin = async (googleData) => {
    const res = await fetch('./google/auth/', {
      method: 'POST',
      body: JSON.stringify({
        token: googleData.credential,
      }),
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    setUserName(data.user.name);
  };

  const handleError = (error) => {
    console.log(error);
  };

  const handleLogout = async () => {
    await fetch('./google/logout/');
    setUserName('');
  };

  const protectedRoute = async () => {
    const response = await fetch('./google/protected/');
    if (response.status === 200) {
      alert('You are authorized to see this!');
    } else if (response.status === 401) {
      alert('You are not authorized to see this!');
    } else {
      alert('Something went wrong!');
    }
    };
    
    return (
        <nav className='Nav'>
            <div className='filter'>
                <MovieFilter />
            </div>
            <div className='sort-votes'>
                <MoviesSortedByVotes />
            </div>
            <div className='sort-titles'>
                <MoviesSortedByTitles />
            </div>
           <div className='Search'>
                <SearchBar />
            </div>
            <div className="logIn">
                <h2>Welcome {username ? username : 'Anonymous'}</h2>
                {!username && (
                    <GoogleLogin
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
            <div>
				<ul id="navbar">
					<li><Link to="/">Home</Link></li>
					<li><Link to="/watchlist">Watchlist</Link></li>
				</ul>
			</div>
        </nav>
    );
}
export default Nav;