import React, { useState, useEffect, useRef } from 'react';
import { Link } from "react-router-dom";
import { ArrowLeft, Gem, Search, TrendingUp, Globe, Building2, MapPin, Award, ChevronDown, ArrowRight, ArrowUp } from "lucide-react";
import FloatingButtons from "../ui/FloattingButtons";
// --- 1. Custom Hook for Scroll Animation ---
// (Normally this would be in a separate file like '../ui/useScrollAnimation')
export const useScrollAnimation = (threshold = 0.15) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target); // Only animate once
        }
      },
      { threshold, rootMargin: "0px 0px -50px 0px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [threshold]);

  return { ref, isVisible };
};

// --- 2. Reveal Wrapper Component ---
// This handles the logic for opacity, transform direction, and delays
const Reveal = ({ children, className = "", delay = 0, direction = "up", as: Tag = "div" }) => {
  const { ref, isVisible } = useScrollAnimation();

  // Map directions to Tailwind transform classes
  const directions = {
    up: "translate-y-8",
    down: "translate-y-8", // usually not needed for scroll down
    left: "-translate-x-8",
    right: "translate-x-8",
    scale: "scale-95"
  };

  const baseClasses = "transition-all duration-1000 ease-out";
  
  // State classes
  const stateClasses = isVisible 
    ? "opacity-100 translate-0 scale-100" 
    : `opacity-0 ${directions[direction]}`;

  // Apply delay via inline style for dynamic values
  const style = { transitionDelay: isVisible ? `${delay}ms` : '0ms' };

  return (
    <Tag ref={ref} className={`${baseClasses} ${stateClasses} ${className}`} style={style}>
      {children}
    </Tag>
  );
};

// --- 3. Main Component ---

// Neutral SVG placeholder
const neutralPlaceholder = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23e2e8f0'/%3E%3C/svg%3E";

// Safe asset loading
let interiorImg = neutralPlaceholder;
let dubaiestatevideo = neutralPlaceholder;

try {
  interiorImg = new URL("../../assets/realestate-interior.jpg", import.meta.url).href;
} catch (e) { /* ignore */ }

try {
  dubaiestatevideo = new URL("../../assets/hero-realestate-video.mp4", import.meta.url).href;
} catch (e) { /* ignore */ }

const services = [
  { icon: Gem, title: "Off-Market Deals", desc: "Exclusive access to high-potential properties not available to the public. Our network of developers and private sellers gives you first-mover advantage on premium assets." },
  { icon: Search, title: "Due Diligence", desc: "Comprehensive property analysis ensuring transparency, risk mitigation, and informed decision-making. We leave no stone unturned in protecting your investment." },
  { icon: TrendingUp, title: "Investment Strategies", desc: "Tailored approaches aligned with your financial goals and risk tolerance. From capital appreciation to rental yield optimization, we design the perfect portfolio." },
  { icon: Globe, title: "Global Market Expertise", desc: "Leveraging international market intelligence to identify emerging trends and high-yield prospects across Dubai's dynamic real estate landscape." },
];

const stats = [
  { icon: Building2, value: "$2B+", label: "Portfolio Value" },
  { icon: MapPin, value: "150+", label: "Premium Properties" },
  { icon: Award, value: "20+", label: "Years Experience" },
];

const sectors = [
  { title: "Luxury Residential", desc: "Penthouses, villas, and waterfront apartments in Dubai's most prestigious addresses including Palm Jumeirah, Downtown, and Dubai Marina." },
  { title: "Commercial Properties", desc: "Grade A office spaces, retail outlets, and mixed-use developments in prime business districts with strong tenant demand." },
  { title: "Off-Plan Investments", desc: "Early-stage opportunities in upcoming developments from top-tier developers, offering significant capital appreciation potential." },
];

const RealEstate = () => {
   useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);
  
  const scrollToStats = () => {
    document.getElementById('stats-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-amber-200">
      {/* Professional Google Fonts Import */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;14..32,400;14..32,500;14..32,600;14..32,700&family=Playfair+Display:wght@400;500;600;700;800&display=swap');
          
          .hero-heading {
            font-family: 'Playfair Display', Georgia, serif;
            letter-spacing: -0.02em;
            font-weight: 700;
          }
          
          .hero-subtext {
            font-family: 'Inter', system-ui, -apple-system, sans-serif;
            font-weight: 400;
            letter-spacing: -0.01em;
            line-height: 1.5;
          }
          
          .hero-back-link {
            font-family: 'Inter', system-ui, -apple-system, sans-serif;
            font-weight: 500;
            letter-spacing: 0.03em;
            text-transform: uppercase;
            font-size: 0.75rem;
          }
          
          @keyframes gentle-bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(8px); }
          }
          .animate-gentle-bounce {
            animation: gentle-bounce 2s ease-in-out infinite;
          }
        `}
      </style>

      {/* Hero Section */}
      <section className="relative h-[100vh] min-h-[500px] overflow-hidden">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster={neutralPlaceholder}
        >
          <source src={dubaiestatevideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/30" />
        
        <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center">
          <Reveal direction="left" delay={0}>
            <Link 
              to="/" 
              className="hero-back-link inline-flex items-center gap-2 transition-all duration-500 mb-6 group text-white/90 hover:text-white"
            >
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform text-[#4C5F7F]" /> 
              Back to Home
            </Link>
          </Reveal>
          
          <Reveal direction="up" delay={100}>
            <h1 className="hero-heading text-4xl md:text-5xl lg:text-6xl mb-5 max-w-3xl leading-tight text-white" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              Premium Real Estate Investments in <span style={{ color: '#C49A6C' }}>Dubai</span>
            </h1>
          </Reveal>
          
          <Reveal direction="up" delay={200}>
            <p className="hero-subtext text-base md:text-lg max-w-2xl leading-relaxed text-white/90">
              Dubai stands as a symbol of architectural marvels and visionary urban planning. We guide discerning investors toward lucrative opportunities across all sectors of this dynamic market.
            </p>
          </Reveal>
        </div>

        {/* Scroll Down Indicator */}
        <button
          onClick={scrollToStats}
          className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-20 group focus:outline-none"
          aria-label="Scroll down to explore more"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-full p-1 border border-white/20 transition-all duration-300 hover:bg-white/20 hover:border-white/40 group-hover:scale-110">
            <ChevronDown className="w-6 h-6 text-white animate-gentle-bounce" />
          </div>
        </button>
      </section>

      {/* Stats Section */}
      <section id="stats-section" className="py-16 bg-white border-y border-slate-200">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} direction="up" delay={i * 100}>
                <div
                  className="text-center p-6 rounded-xl bg-slate-50 border border-slate-200 transition-all duration-300 hover:shadow-md hover:-translate-y-1"
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = '#C49A6C'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = '#e2e8f0'}
                >
                  <stat.icon className="w-8 h-8 mx-auto mb-3" style={{ color: '#C49A6C' }} />
                  <div className="text-3xl font-bold" style={{ color: '#4C5F7F' }}>{stat.value}</div>
                  <div className="text-sm mt-1 font-medium tracking-wide uppercase" style={{ color: '#4C5F7F' }}>{stat.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="relative py-24 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Reveal direction="left" delay={0}>
                <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: '#4C5F7F' }}>
                  Investment Sectors
                </h2>
              </Reveal>
              
              <Reveal direction="left" delay={100}>
                <p className="text-slate-600 mb-10 text-lg leading-relaxed">
                  We cover every segment of Dubai's real estate market, providing diversified investment opportunities.
                </p>
              </Reveal>

              <div className="space-y-4">
                {sectors.map((sector, i) => (
                  <Reveal key={sector.title} direction="left" delay={200 + (i * 100)}>
                    <div
                      className="p-6 rounded-xl bg-white border border-slate-200 hover:shadow-lg transition-all duration-300 group cursor-default"
                      onMouseEnter={(e) => e.currentTarget.style.borderColor = '#C49A6C'}
                      onMouseLeave={(e) => e.currentTarget.style.borderColor = '#e2e8f0'}
                    >
                      <h3 className="text-lg font-bold mb-2 group-hover:transition-colors" style={{ color: '#4C5F7F' }}>{sector.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{sector.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            
            <Reveal direction="scale" delay={300}>
              <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-slate-200/50 group">
                <img 
                  src={interiorImg} 
                  alt="Dubai luxury interior" 
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" 
                  loading="lazy"
                  onError={(e) => { e.target.src = neutralPlaceholder; }}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Reveal direction="up" delay={0}>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#4C5F7F' }}>
                Our Expertise
              </h2>
            </Reveal>
            <Reveal direction="up" delay={100}>
              <p className="text-slate-600 text-lg">
                Comprehensive real estate advisory services that protect and grow your investments.
              </p>
            </Reveal>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((svc, i) => (
              <Reveal key={svc.title} direction="up" delay={i * 100}>
                <div
                  className="group flex gap-6 p-8 rounded-2xl bg-slate-50 border border-slate-200 hover:shadow-md hover:bg-white transition-all duration-300 hover:-translate-y-1"
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = '#C49A6C'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = '#e2e8f0'}
                >
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300" style={{ backgroundColor: '#F6F0E9' }}>
                    <svc.icon className="w-7 h-7" style={{ color: '#C49A6C' }} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2" style={{ color: '#4C5F7F' }}>{svc.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{svc.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="left" delay={0} className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight" style={{ color: '#4C5F7F' }}>
                Your Gateway to Dubai's <span style={{ color: '#C49A6C' }}>Finest Properties</span>
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6 text-lg">
                We craft tailor-made property portfolios designed for maximum appreciation and sustainable returns. Whether you're seeking a luxury residence, a commercial asset, or a diversified portfolio, our team delivers unmatched expertise and exclusive access.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                With deep roots in Dubai's real estate market and a commitment to transparency, we transform investment aspirations into tangible wealth.
              </p>
              <Link 
                to="/#contact-section" 
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-lg transition-all hover:shadow-xl hover:-translate-y-1"
                style={{ backgroundColor: '#C49A6C', color: 'white' }}
              >
                Explore Opportunities <ArrowRight size={20} />
              </Link>
            </Reveal>
            
            <Reveal direction="right" delay={200} className="order-1 lg:order-2">
              <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-slate-200 group">
                <img 
                  src={interiorImg} 
                  alt="Luxury Dubai interior" 
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" 
                  loading="lazy"
                  onError={(e) => { e.target.src = neutralPlaceholder; }}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t backdrop-blur-sm py-8 px-6 lg:px-25" style={{ borderColor: '#4C5F7F20', backgroundColor: '#4C5F7F', color: 'white' }}>
        <div className="container mx-auto max-w-7xl flex flex-col sm:flex-row justify-between items-center gap-4 text-">
          <div className="text-center sm:text-left">
            © 2026 J&F Holdings LLC. All rights reserved.
          </div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 cursor-pointer"
            style={{ backgroundColor: '#C49A6C', color: 'white', borderColor: '#C49A6C' }}
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
            <span>Back to top</span>
          </button>
        </div>
      </footer>
       <FloatingButtons />
    </div>
  );
};

export default RealEstate;