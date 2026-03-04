import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PrivateLayout from './components/PrivateLayout';
import PublicRoute from './components/PublicRoute';
import FeatureBlocks from './components/FeatureBlocks';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Leads from './pages/Leads';
import Automation from './pages/Automation';
import ConnectInstagram from './pages/ConnectInstagram';
import Landing from './pages/Landing';
import Resources from './Resources';
import About from './About';
import Pricing from './Pricing';
import LogoPage from './pages/LogoPage';




function App() {
  return (
    <Router>
      <Routes>

      
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/LogoPage" element={<LogoPage/>} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/pricing" element={<Pricing />} />

  
        <Route element={<PublicRoute />}>
          <Route path="/featureblocks" element={<FeatureBlocks />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>


      
        <Route element={<PrivateLayout />}>
          <Route path="/connect" element={<ConnectInstagram />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/home" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/automation" element={<Automation />} />
        </Route>

      </Routes>
    </Router>
  );
}

export default App;