import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from './herosection';
import HomeAbout from './About';
import DivisionsSection from './DivisionSection';
import ContactSection from './ContactSection';
import Footer from '../Layout/Footer';

const HomeAboutSection = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#contact-section') {
      const element = document.getElementById('contact-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [hash]);

  return (
    <div>
      <HeroSection />
      <div id="about-section">
        <HomeAbout />
        <DivisionsSection />
        <ContactSection />  
        <Footer />
      </div>
    </div>
  );
};

export default HomeAboutSection;