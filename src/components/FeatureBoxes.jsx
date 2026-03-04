import React from "react";
import { Container, Typography } from "@mui/material";
import "./FeatureBoxes.css";
import {
  FaWhatsapp,
  FaShoppingCart,
  FaFacebookMessenger,
} from "react-icons/fa";

function FeatureBoxes() {
  return (
    <div className="feature-section">
      <Container className="feature-heading">
        <Typography variant="h4" className="title">
          Powerful Features
        </Typography>

        <Typography variant="body" className="subtitle">
          Automate your growth, track performance, and scale your business with smart tools.
        </Typography>
      </Container>

      <div className="boxes-container">
        <div className="box">
          <div className="icon-circle">
            <FaWhatsapp />
          </div>
          <h3>Instant Chat</h3>
          <p>Connect instantly with users through smart messaging.</p>
        </div>

        <div className="box">
          <div className="icon-circle">
            <FaShoppingCart />
          </div>
          <h3>Smart Shopping</h3>
          <p>Experience fast and secure shopping services.</p>
        </div>

        <div className="box">
          <div className="icon-circle">
            <FaFacebookMessenger />
          </div>
          <h3>Live Support</h3>
          <p>24/7 customer support with real-time updates.</p>
        </div>
      </div>
    </div>
  );
}

export default FeatureBoxes;