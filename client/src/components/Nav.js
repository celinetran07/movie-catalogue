import SearchBar from './SearchBar';
import Burger from './Burger';
import '../Styles/Nav.scss';
import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import PopupLogIn from './PopupLogIn';
import Translation from './Translation';

/**
 * Nav bar component which holds theme switcher, log in, 
 * burger menu, search bar and home + watchlist buttons
 * @param {*} props 
 * @returns 
 * @author Mate & Celine
 */
function Nav(props) {
  const { t } = useTranslation();
  const [userEmail, setUserEmail] = useState('');
  const [isLogged, setIsLog] = useState();

  const [colorTheme, setColorTheme] = useState('theme-dark');
  useEffect(() => {
    const currentTheme = localStorage.getItem('theme-color');
    if (currentTheme) {
      setColorTheme(currentTheme);
    }
  }, []);

  const handleClick = (theme) => {
    setColorTheme(theme);
    localStorage.setItem('theme-color', theme);
  }

  /**
   * @param {*} childData
   * function that gets the email of the user
   * @author Harout Dabbaghian
   */

  function callBack(childData) {
    setUserEmail(childData)
  }

  function handleCallbacks(colorTheme) {
    setColorTheme(colorTheme);
  }

  /**
   * 
   * function that checks if the user is logged in or not and sets the state of isLogged accordingly
   * @author Harout Dabbaghian
   */

  (async () => {
    const response = await fetch('./google/protected/');
    if (response.status === 200)
      setIsLog(true);
  })();


  return (
    <nav className={`Nav ${colorTheme}`} id='outer-container'>
      <div> {props.handleCallbacks(colorTheme)}</div>
      <Burger pageWrapId={'page-wrap'} outerContainerId={'outer-container'} color={colorTheme} />
      <div className='theme-options'>
        <div id='theme-dark' onClick={() => handleClick('theme-dark')} className={`${colorTheme === 'theme-dark' ? 'active' : ''}`} />
        <div id='theme-aqua' onClick={() => handleClick('theme-aqua')} className={`${colorTheme === 'theme-aqua' ? 'active' : ''}`} />
        <div id='theme-light' onClick={() => handleClick('theme-light')} className={`${colorTheme === 'theme-light' ? 'active' : ''}`} />
      </div>
      <div id='page-wrap' className='content-box'>
        <div className="Translation">
          <Translation color={colorTheme} />
        </div>
        <div className='PopupLogIn'>
          <PopupLogIn handleCallback={callBack} color={colorTheme} />
          <div id='popup-root'> </div>
        </div>
        <div className='Search'>
          <SearchBar color={colorTheme} />
        </div>
        <div className="navbar-container">
          <div className="navbar">
            <ul className="navbar-menu" id="navbar">
              <li><Link to="/">{t('description.home')}</Link></li>
              {isLogged === true ? (<li><Link to="/watchlist" state={{ userID: userEmail }}>{t('description.watchlist')}</Link></li>) : ("")}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Nav;