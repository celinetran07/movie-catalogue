import React, { useState, useEffect } from 'react';
import Popup from 'reactjs-popup';
import { GoogleLogin } from '@react-oauth/google';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import { useTranslation, Trans } from 'react-i18next';

/**
 * A popup that contains a login form
 */
function PopupLogIn(props) {
  // Initialize state variables
  const [username, setUsername] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [isLog, setIsLog] = useState(null);

  // Load user data from the server
  useEffect(() => {
    async function fetchUserData() {
      try {
        const [userResponse] = await Promise.all([
          fetch('./google/auth/user/').then((response) => response.json()),
        ]);
        if (userResponse && userResponse.user && userResponse.user.name) {
          setUsername(userResponse.user.name);
          setUserEmail(userResponse.user.email);
        } else {
          setUsername('');
        }
      } catch (error) {
        setUsername('');
      }
    }
    fetchUserData();
  }, []);

  // Handle login form submission
  const handleLogin = async (googleData) => {
    try {
      const response = await fetch('./google/auth/', {
        method: 'POST',
        body: JSON.stringify({
          token: googleData.credential,
        }),
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const { user } = await response.json();
      setUsername(user.name);
      setUserEmail(user.email);
    } catch (error) {
      console.error(error);
    }
  };

  // Handle login form errors
  const handleError = (error) => {
    console.error(error);
  };

  // Handle logout button click
  const handleLogout = async () => {
    try {
      await fetch('./google/logout/');
      setUsername('');
    } catch (error) {
      console.error(error);
    }
  };

  const { t } = useTranslation();

  return (
    <Popup
      trigger={(open) => (
        <button className="logIn-icon" aria-label="user">
          <FontAwesomeIcon icon={faUser} />
          {open ? 'Opened' : 'Closed'}
        </button>
      )}
    >
      {(close) => (
        <div>
          <div>{props.handleCallback(userEmail)}</div>
          <div className="logIn">
            <h2>Welcome {username ? username : 'Anonymous'}</h2>
            {!username && (
              <GoogleLogin
                buttonText="Login"
                onSuccess={handleLogin}
                onFailure={handleError}
                cookiePolicy={'single_host_origin'}
                responseType="code,token"
                scope="https://www.googleapis.com/auth/userinfo.profile"
              />
            )}
            <button onClick={handleLogout}>{t('description.logout')}</button>
            <h2> Hello </h2>
          </div>
          <a className='close' onClick={close}> &times;</a>
        </div>
      )}
    </Popup>
  );
}
export default PopupLogIn;