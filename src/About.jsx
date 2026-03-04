import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";   

export default function About() {
  return (
    <>
      <style>{`
        body {
          background: linear-gradient(180deg, #f5f6fa, #eef1f7);
        }

        .about-container {
          display: grid;
          grid-template-columns: 1fr 420px;
          gap: 60px;
          align-items: center;
        }

        .left-content h2 {
          font-size: 36px;
          margin-bottom: 20px;
          font-weight: 600;
        }

        .subtitle {
          color: #5f46b0;
          margin-bottom: 15px;
          font-size: 16px;
        }

        .verified {
          font-weight: 600;
          margin-bottom: 30px;
          font-size: 15px;
        }

        .verified-icon {
          color: #1877f2;
          margin-left: 6px;
        }

        .logo-box {
          margin-top: 20px;
          width: 130px;
          height: 130px;
          cursor: pointer;
          transition: transform 0.3s ease;
        }

        .logo-box:hover {
          transform: scale(1.08);
        }

        .logo-box img {
          width: 200%;
          height: 120%;
          object-fit: contain;
        }

        .cta-image-box {
          position: relative;
          width: 90%;
          height: 320px;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 20px 50px rgba(0,0,0,0.12);
          transition: transform 0.3s ease;
        }

        .cta-image-box:hover {
          transform: translateY(-8px);
        }

        .cta-image-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .cta-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.65), transparent);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 25px;
          color: white;
        }
      `}</style>

      <div className="about-section">
        <div className="about-container">

          {/* LEFT SIDE */}
          <div className="left-content">
            <h2>About Flowtica</h2>

            <p className="subtitle">
              Learn about our mission and growing community
            </p>

            <p className="verified">
              Meta Verified <FaCheckCircle className="verified-icon" />
            </p>

            <Link to="/logopage" style={{ textDecoration: "none" }}>
  <div className="logo-box">
    <img
      src="https://st2.depositphotos.com/3867453/5508/v/450/depositphotos_55081423-stock-illustration-letter-f-logo-icon-design.jpg"
      alt="Flowtica Logo"
    />
  </div>
</Link>

          </div>

          {/* RIGHT SIDE */}
          <div className="cta-image-box">
            <img
              src="https://img.freepik.com/premium-photo/attractive-woman-with-laptop-banner_700248-5628.jpg"
              alt="Grow Together"
            />
            <div className="cta-overlay">
              <h3>Let's Grow Together</h3>
              <p>Join our affiliate program</p>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}