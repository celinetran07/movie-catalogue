import SearchBar from './components/SearchBar';
import Burger from './Burger';
import './Styles/Nav.scss';
import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { useTranslation, Trans } from 'react-i18next';
import PopupLogIn from './PopupLogIn';


// used for static translation
const lngs = {
  en: { nativeName: 'English' },
  fr: { nativeName: 'Français' }, 
  ru: { nativeName: 'Русский' }, 
  ar: { nativeName: 'հայերեն' }
};

function Nav() {
  const { t, i18n} = useTranslation();
    
    
    return (
      <nav className='Nav' id='outer-container'>
        <Burger pageWrapId={'page-wrap'} outerContainerId={'outer-container'} />
        <main id='page-wrap'>
          <section class="Translation">
            {Object.keys(lngs).map((lng) => (
              <button key={lng} style={{ fontWeight: i18n.resolvedLanguage === lng ? 'bold' : 'normal' }} type="submit" onClick={() => i18n.changeLanguage(lng)}>
                {lngs[lng].nativeName}
              </button>
            ))}
          </section>
          <section className='PopupLogIn'>
            <PopupLogIn />
            <div id='popup-root'> </div>
          </section>
          <section className='Search'>
            <SearchBar />
          </section>
          <section>
            <ul id="navbar">
              <li><Link to="/">{t('description.home')}</Link></li>
              <li><Link to="/watchlist">{t('description.watchlist')}</Link></li>
            </ul>
          </section>
        </main>
      </nav>
    );
}
export default Nav;