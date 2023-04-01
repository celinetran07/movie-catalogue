import SearchBar from './components/SearchBar';
import Burger from './Burger';
import './Styles/Nav.scss';
import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import PopupLogIn from './PopupLogIn';


// used for static translation
const lngs = {
  en: { nativeName: 'English' },
  fr: { nativeName: 'Français' },
  ru: { nativeName: 'Русский' },
  ar: { nativeName: 'հայերեն' }
};

function Nav() {
  const { t, i18n } = useTranslation();
  const [userEmail, setUserEmail] = useState('');
  const [isLogged, setIsLog] = useState();

  /**
   * @param {*} childData
   * function that gets the email of the user
   * @author Harout Dabbaghian
   */

  function CallBack(childData) {
    setUserEmail(childData)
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
    <nav className='Nav' id='outer-container'>
      <Burger pageWrapId={'page-wrap'} outerContainerId={'outer-container'} />
      <div id='page-wrap'>
        <div class="Translation">
          {Object.keys(lngs).map((lng) => (
            <button key={lng} style={{ fontWeight: i18n.resolvedLanguage === lng ? 'bold' : 'normal' }} type="submit" onClick={() => i18n.changeLanguage(lng)}>
              {lngs[lng].nativeName}
            </button>
          ))}
        </div>
        <div className='PopupLogIn'>
          <PopupLogIn handleCallback={CallBack} />
          <div id='popup-root'> </div>
        </div>
        <div className='Search'>
          <SearchBar />
        </div>
        <div>
          <ul id="navbar">
            <li><Link to="/">{t('description.home')}</Link></li>
            {
            console.log(isLogged + Date.now())}
            {isLogged === true ? (<li><Link to="/watchlist" state={{ userID: userEmail }}>{t('description.watchlist')}</Link></li>) : ("")}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Nav;