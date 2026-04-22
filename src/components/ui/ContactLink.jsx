import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function ContactLink({ children, className }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = (e) => {
    e.preventDefault();

    if (location.pathname === '/') {
      // Already on home page → scroll directly
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // On any other page → navigate home with a flag
      navigate('/', { state: { scrollToContact: true } });
    }
  };

  return (
    <a href="/#contact" onClick={handleClick} className={className}>
      {children || 'Contact'}
    </a>
  );
}