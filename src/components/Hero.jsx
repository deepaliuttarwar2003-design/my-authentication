import React from "react";
import { Box, Typography, Button } from "@mui/material";
import "./Hero.css";
import { useNavigate } from "react-router-dom";
import {Link} from "react-router-dom";

function Hero() {
  const navigate = useNavigate();
  return (
    <Box className="hero-container">
      <Box className="hero-bg" />
      <Box className="hero-overlay" />
      <Box className="hero-content">
        <Typography className="hero-title">
        Automate Your DMs .
          <br />
          <span className="highlight">Multiply Your Results.</span>
        </Typography>
        <Typography className="hero-subtitle">
          Reply instantly. Send links automatically. Boost engagement effortlessly.
        </Typography>
        <Link to="/login" style={{ textDecoration: "none" }}>
     <Button
  variant="contained"
  sx={{
    background: "linear-gradient(90deg, #75b2c5, #136981)",
    color: "#fff",
    fontWeight: 600,
    padding: { xs: "8px 20px", md: "10px 28px" }, 
    borderRadius: "30px",
    textTransform: "none",
    fontSize: { xs: "14px", md: "16px" }, 
    transition: "all 0.3s ease",
    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
    "&:hover": {
      background: "linear-gradient(90deg, #51b8c4, #33ddf0)",
      transform: "scale(1.05)",
      boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
    },
  }}
>
      Create your free account 
    </Button>
      </Link>

      </Box>        

      
      <Box className="floating-card card-one">
        💬 “Send me the trial link”
      </Box>

      <Box className="floating-card card-two">
        🚀 Link sent in DM!
      </Box>

      <Box className="floating-card card-three">
        🔥 60K+ Messages Delivered
      </Box>

    </Box>
  );
}

export default Hero;