import React, { useState, useEffect } from 'react'
import Popup from 'reactjs-popup';
import { GoogleLogin } from '@react-oauth/google';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import { useTranslation, Trans } from 'react-i18next';
/**
 * function that puts all the log in elements into a popup
 * @returns 
 */
function PopupLogIn(props){
  const { t, i18n} = useTranslation();
    const [username, setUserName] = useState('');
    const [ isLog, setIsLog] = useState();
      const fetchUser = async () => {
    try {
      const response = await fetch('./google/auth/user/');
      const data = await response.json();
      if (data && data.user && data.user.email) {
        setUserName(data.user.email);
      } else {
        setUserName('');
      }
    } catch (error) {
      setUserName('');
    }
  };
  console.log(username);
  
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
    setUserName(data.user.email);
    setIsLog(true);
  };

  const handleError = (error) => {
    console.log(error);
  };

  const handleLogout = async () => {
    await fetch('./google/logout/');
    setUserName('');
    setIsLog(false)
  };

  const protectedRoute = async () => {
    const response = await fetch('./google/protected/');
    if (response.status === 200) {
      setIsLog(true);
      alert('You are authorized to see this!');
    } else if (response.status === 401) {
      alert('You are not authorized to see this!');
    } else {
      alert('Something went wrong!');
    }
    };
    return(
        <Popup trigger={open => (
          <button className="logIn-icon" aria-label="user"> <FontAwesomeIcon icon={faUser}/>{open ? 'Opened' : 'Closed'} </button> )}>
            {close => (
                <div>
                  <div> {props.handleCallback(username, isLog)}</div>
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
                <button onClick={handleLogout}>{t('description.logout')}</button>
                <button onClick={protectedRoute}>{t('description.test')}</button>
                <h2> Hello </h2>
            </div>
                    <a className='close' onClick={close}> &times;</a>
                </div>
            )}
        </Popup>
    );
}
export default PopupLogIn;