// Healthcare.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Link } from "react-router-dom";
import {
  ArrowLeft, Shield, Globe, TrendingUp, MonitorSmartphone, UserRound,
  HeartHandshake, BarChart3, Stethoscope, HeartPulse, Activity, Brain,
  Pill, Hospital, CheckCircle2, ChevronRight, Zap, Target, Layers, Crosshair,
  ArrowRight, ArrowUp, ChevronDown
} from 'lucide-react';
import heroImg from "../../assets/division-tech.jpg";
import FloatingButtons from "../ui/FloattingButtons";

// ========================
// Scroll Animation Hook
// ========================
const useScrollAnimation = (
  threshold = 0.1,
  rootMargin = '0px 0px -50px 0px',
  once = true
) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const currentRef = ref.current;
    if (!currentRef) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once && currentRef) observer.unobserve(currentRef);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(currentRef);
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [threshold, rootMargin, once]);

  return { ref, isVisible };
};

// ========================
// Assets & Placeholders
// ========================
const neutralPlaceholder = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23e2e8f0'/%3E%3C/svg%3E";
let healthcareHeroImg = heroImg;
try {
  healthcareHeroImg = heroImg;
} catch (e) {}

// ========================
// Data
// ========================
const stats = [
  { icon: HeartPulse, value: "25+", label: "Healthcare Investments", trend: "+12 this year" },
  { icon: Activity, value: "1M+", label: "Patients Impacted", trend: "Growing rapidly" },
  { icon: Brain, value: "15+", label: "Digital Solutions", trend: "AI-powered" },
  { icon: Hospital, value: "40+", label: "Partner Facilities", trend: "Across the GCC" },
];

const focusItems = [
  { icon: MonitorSmartphone, title: "Telemedicine platforms", desc: "Virtual care enabling remote consultations & chronic disease management across borders." },
  { icon: Brain, title: "AI-powered diagnostics", desc: "Machine learning models for early disease detection and clinical decision support." },
  { icon: HeartPulse, title: "Mental wellness", desc: "Accessible therapy and stress-management tools reaching millions at scale." },
  { icon: Pill, title: "Pharmaceutical innovation", desc: "Next-generation drug delivery systems and supply chain optimization." },
];

const services = [
  { icon: MonitorSmartphone, title: "HealthTech & Apps", desc: "Telemedicine, remote monitoring and medication management apps that bring care to patients' fingertips.", featured: true },
  { icon: UserRound, title: "Provider Investments", desc: "Strategic capital for healthcare providers committed to elevating wellbeing and operational excellence.", featured: false },
  { icon: HeartHandshake, title: "Strategic Partnerships", desc: "Collaborations that combine expertise and resources across the Middle East healthcare landscape.", featured: false },
  { icon: BarChart3, title: "Turnaround Investments", desc: "Transforming struggling medical entities into thriving operations with capital and operational discipline.", featured: false },
  { icon: Stethoscope, title: "Empowering Professionals", desc: "Cutting-edge tools that let doctors, nurses and caregivers focus on high-quality, compassionate care.", featured: false },
  { icon: Shield, title: "Compliance & Trust", desc: "Rigorous governance and regulatory alignment that protects patients, partners and our investments.", featured: false },
];

// ========================
// Main Component
// ========================
const Healthcare = () => {

   useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);
  
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation(0.1);
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation(0.1);
  const { ref: focusRef, isVisible: focusVisible } = useScrollAnimation(0.1);
  const { ref: servicesRef, isVisible: servicesVisible } = useScrollAnimation(0.1);
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation(0.1);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToStats = () => {
    statsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-amber-200">
      {/* Global Styles */}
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

          /* Background animation from "Where we make the greatest impact" to end */
          @keyframes animatedBackground {
            0% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
            100% {
              background-position: 0% 50%;
            }
          }
          .animated-bg-wrapper {
            background: linear-gradient(105deg, #ffffff, #fef9f0, #ffffff);
            background-size: 200% 200%;
            animation: animatedBackground 18s ease infinite;
          }
        `}
      </style>

      {/* Hero Section */}
      <section className="relative h-[100vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img 
            src={healthcareHeroImg} 
            alt="Healthcare innovation"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900/10" />
        </div>
        
        <div ref={heroRef} className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center">
          <Link 
            to="/" 
            className={`hero-back-link inline-flex items-center gap-2 transition-all duration-700 mb-6 group ${heroVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
            style={{ color: '#FFFFFF', textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" style={{ color: '#C49A6C' }} /> 
            Back to Home
          </Link>
          
          <h1 className={`hero-heading text-4xl md:text-5xl lg:text-6xl mb-5 max-w-3xl leading-tight transition-all duration-700 delay-100 text-white ${heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ textShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
            Redefining <span style={{ color: '#C49A6C' }}>Healthcare</span> for tomorrow
          </h1>
          
          <p className={`hero-subtext text-base md:text-lg max-w-2xl leading-relaxed transition-all duration-700 delay-200 text-white ${heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`} style={{ textShadow: '0 1px 4px rgba(0,0,0,0.2)' }}>
            We invest in digital health, exceptional providers and transformative collaborations shaping the future of care across the Middle East and beyond.
          </p>
        </div>

        {/* Scroll Down Indicator */}
        <button
          onClick={scrollToStats}
          className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-20 group focus:outline-none"
          aria-label="Scroll down to explore more"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-full p-1 border border-white/30 transition-all duration-300 hover:bg-white/20 hover:border-white/50 group-hover:scale-110">
            <ChevronDown className="w-6 h-6 text-white animate-gentle-bounce" />
          </div>
        </button>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-16 bg-white border-y border-slate-200">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`text-center p-6 rounded-xl bg-slate-50 border border-slate-200 transition-all duration-700 hover:shadow-md ${statsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${i * 100}ms` }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = '#C49A6C'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = '#e2e8f0'}
              >
                <stat.icon className="w-8 h-8 mx-auto mb-3" style={{ color: '#C49A6C' }} />
                <div className="text-3xl font-bold" style={{ color: '#4C5F7F' }}>{stat.value}</div>
                <div className="text-sm mt-1 font-medium tracking-wide uppercase" style={{ color: '#4C5F7F' }}>{stat.label}</div>
                <div className="text-xs text-slate-500 mt-2">{stat.trend}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ANIMATED BACKGROUND WRAPPER STARTS HERE (from "Where we make the greatest impact" to end) */}
      <div className="animated-bg-wrapper">

        {/* Focus Areas Section */}
        <section ref={focusRef} className="relative py-24 overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className={`text-3xl md:text-4xl font-bold mb-6 transition-all duration-700 ${focusVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ color: '#4C5F7F' }}>
                  Where we make the <span style={{ color: '#C49A6C' }}>greatest impact</span>
                </h2>
                <p className="text-slate-600 mb-10 text-lg leading-relaxed">
                  We target high-impact areas where technology and healthcare converge to create transformative outcomes that improve lives and generate sustainable value.
                </p>
                <div className="space-y-4">
                  {focusItems.map((item, i) => (
                    <div
                      key={item.title}
                      className={`p-6 rounded-xl bg-white border border-slate-200 hover:shadow-lg transition-all duration-700 group cursor-default ${focusVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
                      style={{ transitionDelay: `${i * 150}ms` }}
                      onMouseEnter={(e) => e.currentTarget.style.borderColor = '#C49A6C'}
                      onMouseLeave={(e) => e.currentTarget.style.borderColor = '#e2e8f0'}
                    >
                      <div className="flex gap-4 items-start">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#F6F0E9' }}>
                          <item.icon className="w-5 h-5" style={{ color: '#C49A6C' }} />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold mb-2 group-hover:transition-colors" style={{ color: '#4C5F7F' }}>{item.title}</h3>
                          <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className={`transition-all duration-700 delay-300 ${focusVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}>
                <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-slate-200/50">
                  <img 
                    src={healthcareHeroImg} 
                    alt="Healthcare technology" 
                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" 
                    loading="lazy"
                    onError={(e) => { e.currentTarget.src = neutralPlaceholder; }}
                  />
                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-white/90 backdrop-blur-sm border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4" style={{ color: '#C49A6C' }} />
                      </div>
                      <div>
                        <div className="text-sm font-semibold" style={{ color: '#4C5F7F' }}>FDA-aligned investment thesis</div>
                        <div className="text-xs text-slate-500">Compliance-first across every deal</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section (Our investment approach) - Learn More Buttons Removed */}
        <section ref={servicesRef} className="py-24 bg-transparent">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 transition-all duration-700 ${servicesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ color: '#4C5F7F' }}>
                Our investment <span style={{ color: '#C49A6C' }}>approach</span>
              </h2>
              <p className="text-slate-600 text-lg">
                Deep sector expertise combined with a relentless commitment to improving patient outcomes and driving innovation at every level.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((svc, i) => (
                <div
                  key={svc.title}
                  className={`group flex gap-6 p-8 rounded-2xl bg-white border border-slate-200 hover:shadow-md hover:bg-white/90 transition-all duration-700 ${servicesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = '#C49A6C'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = '#e2e8f0'}
                >
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300" style={{ backgroundColor: '#F6F0E9' }}>
                    <svc.icon className="w-7 h-7" style={{ color: '#C49A6C' }} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2" style={{ color: '#4C5F7F' }}>{svc.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{svc.desc}</p>
                    {/* "Learn more" button removed as requested */}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Strip */}
        <section className="py-16 bg-transparent border-y border-slate-200/60">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: Crosshair, label: "Precision Investing", desc: "Data-driven deal selection" },
                { icon: Shield, label: "Risk Governance", desc: "Multi-layer compliance framework" },
                { icon: Globe, label: "Regional Reach", desc: "Presence across 6 GCC markets" },
                { icon: Zap, label: "Speed to Impact", desc: "90-day deployment cycle" },
              ].map((item, i) => (
                <div key={item.label} className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center mx-auto mb-3">
                    <item.icon className="w-6 h-6" style={{ color: '#C49A6C' }} />
                  </div>
                  <div className="text-sm font-semibold" style={{ color: '#4C5F7F' }}>{item.label}</div>
                  <div className="text-xs text-slate-500 mt-1">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section ref={ctaRef} className="py-24 bg-transparent border-t border-slate-200/60">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className={`order-2 lg:order-1 transition-all duration-700 ${ctaVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight" style={{ color: '#4C5F7F' }}>
                  Creating a healthier, <span style={{ color: '#C49A6C' }}>more connected world</span>
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6 text-lg">
                  Where innovation meets compassionate care. Partner with J&F Holdings to drive meaningful change in the healthcare landscape and generate sustainable, impactful returns.
                </p>
                <Link 
                  to="/#contact-section" 
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-lg transition-all hover:shadow-xl hover:-translate-y-1"
                  style={{ backgroundColor: '#C49A6C', color: 'white' }}
                >
                  Partner With Us <ArrowRight size={20} />
                </Link>
              </div>
              
              <div className={`order-1 lg:order-2 transition-all duration-700 ${ctaVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}>
                <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-slate-200">
                  <img 
                    src={healthcareHeroImg} 
                    alt="Healthcare partnership" 
                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" 
                    loading="lazy"
                    onError={(e) => { e.currentTarget.src = neutralPlaceholder; }}
                  />
                </div>
              </div>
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

      </div>
      {/* END OF ANIMATED BACKGROUND WRAPPER */}

      <FloatingButtons />
    </div>
  );
};

export default Healthcare;