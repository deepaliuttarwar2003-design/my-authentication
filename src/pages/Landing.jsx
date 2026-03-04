import React from "react";
import { Box } from "@mui/material";
import Navbar1 from "../components/Navbar1";
import Hero from "../components/Hero";
// import hero from "../assets/hero.png";
import HeroSection from "../components/HeroSection";
import FeatureBoxes from "../components/FeatureBoxes";
import EngagementSection from "../components/EngagementSection";
import FeaturesSection from "../components/FeaturesSection";
import FeatureBlock from "../components/FeatureBlocks";
// import Appbar from "../components/Appbar";
// import Navbar from "../components/Navbar";


function Landing() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        // backgroundImage: "url(')",
        // backgroundSize: "cover",
        // backgroundPosition: "center",
        // backgroundRepeat: "no-repeat",
      }}
    >
      {/* <Appbar/> */}
      <Navbar1/> 
       <Hero />
       {/* <Heropng/> */}
       <HeroSection />
      <FeatureBoxes />
      <EngagementSection />
      <FeaturesSection />
      <FeatureBlock/>
      
    </Box>
    );
  
};

export default Landing;
