import SearchBar from './components/SearchBar';
import Burger from './Burger';
import './Styles/Nav.scss';
import React, { useState, useEffect } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { Link } from "react-router-dom";
import { useTranslation, Trans } from 'react-i18next';

// used for static translation
const lngs = {
  en: { nativeName: 'English' },
  fr: { nativeName: 'Français' }, 
  ru: { nativeName: 'Русский' }
};

function Nav() {
  const { t, i18n} = useTranslation();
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
        <nav className='Nav' id='outer-container'>
          <Burger pageWrapId={'page-wrap'} outerContainerId={'outer-container'}/>
          <div id='page-wrap'>
          <div class="Translation">
            {Object.keys(lngs).map((lng) => (
              <button key={lng} style={{ fontWeight: i18n.resolvedLanguage === lng ? 'bold' : 'normal' }} type="submit" onClick={() => i18n.changeLanguage(lng)}>
                {lngs[lng].nativeName}
              </button>
            ))}
        </div>     
           <div className='Search'>
                <SearchBar />
            </div>
            <div className="logIn">
                <h2>{t('description.welcome')}{username ? username : 'Anonymous'}</h2>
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
                <button onClick={handleLogout}>{t('description.logout')}</button>
                <button onClick={protectedRoute}>{t('description.test')}</button>
                <h2> {t('description.hello')} </h2>
            </div>
            <div>
				<ul id="navbar">
					<li><Link to="/">{t('description.home')}</Link></li>
					<li><Link to="/watchlist">{t('description.watchlist')}</Link></li>
				</ul>
			</div>
      </div>
        </nav>
    );
}
export default Nav;