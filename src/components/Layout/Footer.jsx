import React from 'react';
import { MapPin, Building, Mail, Phone } from 'lucide-react';
const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-gray-400 border-t border-gray-800">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="space-y-3">
            <h3 className="text-white text-2xl font-bold tracking-tight">
              J&F Holdings LLC
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Investment Management since 2004
            </p>
            <p className="text-sm text-gray-400 border-l-2 border-amber-500/50 pl-3">
              Principal Investments | Capital Markets | Real Estate
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4 relative inline-block after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:w-8 after:h-0.5 after:bg-amber-500/60">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {['Home', 'About', 'Divisions', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-amber-500 transition-all duration-200"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Contact Column */}
         

<div>
  <h4 className="text-white font-semibold text-lg mb-4 relative inline-block after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:w-8 after:h-0.5 after:bg-amber-500/60">
    Legal & Contact
  </h4>
  <div className="space-y-3 text-sm">
    {/* Location - general office description */}
    <p className="flex items-start gap-2">
      <MapPin size={18} className="text-amber-500 mt-0.5" />
      <span>Office location – Dubai, UAE</span>
    </p>

    {/* Address */}
    <p className="flex items-start gap-2">
      <Building size={18} className="text-amber-500 mt-0.5" />
      <span>DWTC, Convention Tower, Dubai</span>
    </p>

    {/* Email - consistent address */}
    <p className="flex items-start gap-2">
      <Mail size={18} className="text-amber-500 mt-0.5" />
      <a href="mailto:jnfholding@gmail.com" className="hover:text-white transition-colors">
        jnfholding@gmail.com
      </a>
    </p>

    {/* Phone */}
    <p className="flex items-start gap-2">
      <Phone size={18} className="text-amber-500 mt-0.5" />
      <span>+971 4 123 4567</span>
    </p>
  </div>
</div>

          {/* Social & Connect Column */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4 relative inline-block after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:w-8 after:h-0.5 after:bg-amber-500/60">
              Connect
            </h4>
            <div className="flex space-x-4 mb-4">
              <a
                href="#"
                aria-label="LinkedIn"
                className="bg-gray-800 p-2 rounded-full text-gray-400 hover:bg-amber-500/20 hover:text-amber-400 transition-all duration-200 group"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="bg-gray-800 p-2 rounded-full text-gray-400 hover:bg-amber-500/20 hover:text-amber-400 transition-all duration-200"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0021.84-11.75c0-.214-.005-.428-.015-.64a9.936 9.936 0 002.46-2.548l-.047-.02z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="bg-gray-800 p-2 rounded-full text-gray-400 hover:bg-amber-500/20 hover:text-amber-400 transition-all duration-200"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z" />
                </svg>
              </a>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              Follow us for market insights and updates.
            </p>
          </div>
        </div>

        {/* Bottom Bar with Copyright and Strategic Message */}
        <div className="mt-10 pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-gray-500">
          <div className="flex flex-wrap items-center gap-2">
            <span>© {currentYear} J&F Holdings LLC</span>
            <span className="hidden md:inline">•</span>
            <span>All rights reserved</span>
            <span className="hidden md:inline">•</span>
            <button
              onClick={scrollToTop}
              className="text-gray-500 hover:text-amber-400 transition-colors flex items-center gap-1"
            >
              <span>Back to top</span>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </button>
          </div>
          <p className="text-center md:text-right">
            Strategic partner for technology, real estate & healthcare ventures in the Middle East.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;