import React, { useState } from "react";
import "./Navbar1.css";
import { Link } from "react-router-dom";
import About from "../About"; 
import Resources from "../Resources";

function Navbar1() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <header className="navbar-wrapper">
        <div className="navbar">
          <div className="logo">⚡ Flowtica</div>

          {/* Hamburger Icon */}
          <div className={`hamburger ${isOpen ? "active" : ""}`} onClick={toggleMenu}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>

          {/* Nav Links */}
          <div className={`nav-links ${isOpen ? "open" : ""}`}>
            
            {/* ABOUT LINK */}
            <Link 
              to="/about" 
              onClick={(e) => {
                e.preventDefault();   
                setIsAboutOpen(true); 
                setIsResourcesOpen(false); // Make sure Resources closes
                setIsOpen(false);     
              }}
            >
              About
            </Link>

            {/* RESOURCES LINK */}
            <Link 
              to="/resources" 
              onClick={(e) => {
                e.preventDefault(); 
                setIsResourcesOpen(true); // Open the Resources popup
                setIsAboutOpen(false);    // Make sure About closes
                setIsOpen(false);
              }}
            >
              Resources
            </Link>

            {/* PRICING LINK */}
            <Link to="/pricing" onClick={() => setIsOpen(false)}>Pricing</Link>
          </div>
        </div>
      </header>

      {/* --- THE ABOUT POPUP --- */}
      {isAboutOpen && (
        <div className="about-modal-overlay" onClick={() => setIsAboutOpen(false)}>
          <div className="about-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setIsAboutOpen(false)}>✖</button>
            <About />
          </div>
        </div>
      )}

      {/* --- THE RESOURCES POPUP (Works exactly the same!) --- */}
      {isResourcesOpen && (
        <div className="about-modal-overlay" onClick={() => setIsResourcesOpen(false)}>
          {/* We make this box a tiny bit wider (1000px) so the 3 columns fit nicely */}
          <div className="about-modal-content" style={{ maxWidth: "1000px" }} onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setIsResourcesOpen(false)}>✖</button>
            <Resources />
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar1;