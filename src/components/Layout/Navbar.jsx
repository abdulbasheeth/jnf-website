                                                                                                                           import { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/J&FLogo.jpg";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/Aboutsection", label: "About" },
  {
    label: "Divisions",
    isDropdown: true,
    children: [
      { path: "/technology", label: "Technology" },
      { path: "/realestate", label: "Real Estate" },
      { path: "/healthcare", label: "Healthcare" },
    ],
  },
  { label: "contact-section", isContact: true },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredDropdown, setHoveredDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [isContactActive, setIsContactActive] = useState(false);

  const dropdownTimeoutRef = useRef(null);
  const dropdownRef = useRef(null);
  const location = useLocation();

  const rgba = (hex, alpha) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  // Scroll to contact section with offset for fixed navbar
  const scrollToContact = (e) => {
    // Immediately activate Contact button
    setIsContactActive(true);

    const contactSection = document.getElementById("contact-section");
    if (contactSection) {
      const navbarHeight = 80; // Adjust based on your navbar height
      const elementPosition = contactSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }

    setOpen(false);
    if (e && e.currentTarget) {
      e.currentTarget.blur();
    }
  };

  // Scroll effect for navbar styling
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // IntersectionObserver to detect when contact section is visible
  useEffect(() => {
    const contactElement = document.getElementById("contact-section");
    if (!contactElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        setIsContactActive(entry.isIntersecting);
      },
      {
        threshold: 0, // Triggers as soon as any part is visible
        rootMargin: "0px 0px -10px 0px", // Small margin to avoid flicker
      }
    );

    observer.observe(contactElement);
    return () => {
      if (contactElement) observer.unobserve(contactElement);
    };
  }, []);

  // Dropdown hover with delay
  const handleMouseEnter = (label) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setHoveredDropdown(label);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => setHoveredDropdown(null), 200);
  };

  useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setHoveredDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname === path;
  };

  const isDropdownActive = (children) => {
    return children.some(child => location.pathname === child.path);
  };

  const brandColor = "#4C5F7F";
  const brandLight = "#7B8BA3";

  return (
    <nav
      className={`
        fixed z-50 transition-all duration-500
        ${scrolled ? "top-[10px]" : "top-0"}
        ${scrolled ? "left-0 right-0 mx-auto w-[calc(100%-2rem)] lg:w-auto lg:mx-[150px]" : "w-full left-0"}
        ${scrolled ? "rounded-full" : "rounded-none"}
      `}
      style={{
        boxShadow: scrolled
          ? `0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 0 0 1px ${rgba(brandColor, 0.2)}, 0 0 28px 10px ${rgba(brandColor, 0.35)}`
          : `0 0 8px 2px ${rgba(brandColor, 0.08)}`,
        borderBottomColor: scrolled ? "rgba(0,0,0,0.05)" : "transparent",
      }}
    >
      <div
        className={`
          transition-all duration-500
          ${scrolled ? "bg-white/98 backdrop-blur-md py-2" : "bg-white/90 backdrop-blur-sm py-4"}
          ${scrolled ? "rounded-full" : "rounded-none"}
          ${scrolled ? "shadow-lg" : "shadow-sm"}
          border border-transparent
        `}
        style={{ borderColor: scrolled ? "rgba(255,255,255,0.2)" : "transparent" }}
      >
        <div
          className={`
            container mx-auto flex items-center justify-between transition-all duration-500
            ${scrolled ? "px-6 lg:px-[50px]" : "px-6 lg:px-12"}
          `}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div
                className="absolute inset-0 rounded-lg blur-xl opacity-40 group-hover:opacity-60 transition-all duration-500"
                style={{ background: `radial-gradient(circle, ${rgba(brandColor, 0.3)}, transparent)` }}
              ></div>
              <img
                src={logo}
                alt="J&F Holdings"
                className={`transition-all duration-500 relative ${
                  scrolled ? "w-32 h-12" : "w-40 h-16"
                } w-auto rounded-lg shadow-md group-hover:shadow-xl`}
              />
            </div>
            <div className={`transition-all duration-500 ${scrolled ? "scale-95 origin-left" : ""}`}>
              <h1 className="text-xl font-bold tracking-tight leading-none transition-colors duration-300" style={{ color: brandColor }}>
                J & F Holdings
              </h1>
              <span
                className={`text-[10px] uppercase tracking-wider font-semibold transition-all duration-500 block ${
                  scrolled ? "h-0 opacity-0 overflow-hidden" : "h-auto opacity-100 mt-1"
                }`}
                style={{ color: brandLight }}
              >
                Principal Investments | Capital Markets
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative px-1"
                onMouseEnter={() => link.isDropdown && handleMouseEnter(link.label)}
                onMouseLeave={handleMouseLeave}
              >
                {link.isDropdown ? (
                  <button
                    className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      (hoveredDropdown === link.label || isDropdownActive(link.children)) && !isContactActive
                        ? "text-[#4C5F7F] bg-gray-50"
                        : "text-[#3A4A65] hover:text-[#4C5F7F]"
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-300 ${
                        hoveredDropdown === link.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                ) : link.isContact ? (
                  <button
                    onClick={scrollToContact}
                    className={`block px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      isContactActive
                        ? "text-white shadow-md"
                        : "text-[#3A4A65] hover:bg-gray-100 hover:text-[#4C5F7F]"
                    } focus:outline-none focus:ring-0 focus:bg-transparent active:bg-transparent`}
                    style={isContactActive ? { backgroundColor: brandColor } : {}}
                  >
                    Contact
                  </button>
                ) : (
                  <Link
                    to={link.path}
                    className={`block px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      isActive(link.path) && !isContactActive
                        ? "text-white shadow-md"
                        : "text-[#3A4A65] hover:bg-gray-100 hover:text-[#4C5F7F]"
                    }`}
                    style={isActive(link.path) && !isContactActive ? { backgroundColor: brandColor } : {}}
                  >
                    {link.label}
                  </Link>
                )}

                {link.isDropdown && hoveredDropdown === link.label && (
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 animate-fade-in overflow-hidden z-50"
                    onMouseEnter={() => handleMouseEnter(link.label)}
                    onMouseLeave={handleMouseLeave}
                  >
                    {link.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className={`block px-4 py-3 text-sm transition-colors cursor-pointer ${
                          isActive(child.path) && !isContactActive
                            ? "bg-gray-50 text-[#4C5F7F] font-medium"
                            : "text-gray-600 hover:bg-gray-50 hover:text-[#4C5F7F]"
                        }`}
                        onClick={() => {
                          setHoveredDropdown(null);
                          setOpen(false);
                        }}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-[#4C5F7F] rounded-md hover:bg-gray-100 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white border-t border-gray-100 ${
          open ? "max-h-[600px]" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col p-4 gap-2">
          {navLinks.map((link) => (
            <li key={link.label}>
              {link.isDropdown ? (
                <div className="flex flex-col">
                  <button
                    onClick={() => setMobileDropdown(mobileDropdown === link.label ? null : link.label)}
                    className={`flex items-center justify-between w-full text-left px-4 py-3 rounded-lg text-sm font-medium ${
                      isDropdownActive(link.children) && !isContactActive
                        ? "text-[#4C5F7F] bg-gray-50"
                        : "text-[#3A4A65] hover:bg-gray-50"
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-300 ${
                        mobileDropdown === link.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${
                    mobileDropdown === link.label ? 'max-h-40 pl-4' : 'max-h-0'
                  }`}>
                    {link.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        onClick={() => setOpen(false)}
                        className={`block px-4 py-2 text-sm transition-colors cursor-pointer ${
                          isActive(child.path) && !isContactActive
                            ? "text-[#4C5F7F] font-medium"
                            : "text-gray-500 hover:text-[#4C5F7F]"
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : link.isContact ? (
                <button
                  onClick={scrollToContact}
                  className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isContactActive
                      ? "bg-[#4C5F7F] text-white"
                      : "text-[#3A4A65] hover:bg-gray-100"
                  } focus:outline-none focus:ring-0 focus:bg-transparent active:bg-transparent`}
                >
                  Contact
                </button>
              ) : (
                <Link
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.path) && !isContactActive
                      ? "bg-[#4C5F7F] text-white"
                      : "text-[#3A4A65] hover:bg-gray-100"
                  }`}
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out forwards;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;