import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Home from './components/Home/Homeabout';
import AboutPage from './components/pages/Aboutsection'; 
import Technology from "./components/pages/Technology";
import  RealEstate from "./components/pages/RealEstate";
import Healthcare from './components/pages/HealthCare';
import ContactSection from "./components/Home/ContactSection"


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Aboutsection" element={<AboutPage />} />
         <Route path="/technology" element={<Technology />} />
           <Route path="/realestate" element={<RealEstate />} />
            <Route path="/healthcare" element={<Healthcare />} />
            <Route path="/Contactsection" element={<ContactSection/>} />
      </Routes>
        
    </Router>
  );
}

export default App;