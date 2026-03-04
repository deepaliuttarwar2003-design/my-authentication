import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaInstagram } from 'react-icons/fa';
import '../index.css';

const ConnectInstagram = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    const width = 500;
    const height = 550;
    const left = (window.screen.width / 2) - (width / 2);
    const top = (window.screen.height / 2) - (height / 2);

    const popup = window.open(
      "https://www.instagram.com/accounts/login/", 
      "InstagramLogin", 
      `width=${width},height=${height},top=${top},left=${left},scrollbars=yes`
    );

    const timer = setInterval(() => {
      if (popup && popup.closed) {
        clearInterval(timer);
        navigate('/home'); 
      
      }
    }, 1000);
  };

  return (
    <div className="connect-page-container">
      <div className="connect-card-wrapper">
        <div className="connect-content">
          <h1 className="hero-title">
            Let’s <span className="highlight">Kick</span><br />
            Things <span className="highlight">Off!</span>
          </h1>
          <p className="hero-subtitle">
            Start with any channel you like — <br />
            you can connect more later.
          </p>
          <div className="channels-list">
            <button className="channel-card-btn" onClick={handleLogin}>
              <div className="icon-wrapper">
                 <svg width="0" height="0">
                  <linearGradient id="insta-gradient" x1="100%" y1="100%" x2="0%" y2="0%">
                    <stop stopColor="#f09433" offset="0%" />
                    <stop stopColor="#e6683c" offset="25%" />
                    <stop stopColor="#dc2743" offset="50%" />
                    <stop stopColor="#cc2366" offset="75%" />
                    <stop stopColor="#bc1888" offset="100%" />
                  </linearGradient>
                </svg>
                <FaInstagram size={28} style={{ fill: "url(#insta-gradient)" }} />
              </div>
              <span className="channel-name">Instagram</span>
            </button>
          </div>
        </div>
        <div className="connect-image-section">
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            alt="Person holding phone"
            className="hero-image"
          />
        </div>
      </div> 
    </div>
  );
};

export default ConnectInstagram;