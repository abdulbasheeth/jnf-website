import React, { useState, useEffect } from 'react';
import {
  Cpu, Building2, HeartPulse,
  CheckCircle2, Plane, Users, Handshake, Network, Building,
  Gem, Search, TrendingUp, Globe,
  MonitorSmartphone, UserRound, HeartHandshake, BarChart3, Stethoscope,
  ArrowRight,
} from "lucide-react";
import realestate from "../../assets/real-estate-dubai.jpg";
import Technology from "../../assets/division-tech.jpg";
import HealthCare from "../../assets/division-healthcare.jpg";

// Brand colors
const BRAND_COLOR = "#C49A6C";      // Accent color from logo
const PRIMARY_TEXT_COLOR = "#4C5F7F"; // Replaces black

const useScrollAnimation = (threshold = 0.1) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = React.useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold]);

  return { ref, isVisible };
};

const divisions = [
  {
    icon: Cpu,
    title: "Technology",
    intro: "Dubai's strategic location, economic stability & forward-looking policies make it ideal for tech expansion. We bridge international tech companies with Dubai's vibrant ecosystem.",
    image: Technology,
    features: [
      { icon: CheckCircle2, title: "Business Incorporation", desc: "Hassle-free licensing via our own license, immediate operation." },
      { icon: Building, title: "Office Space", desc: "Modern, fully-equipped spaces fostering productivity." },
      { icon: Plane, title: "Relocation Support", desc: "Seamless transition for teams & employees." },
      { icon: Users, title: "Talent Acquisition", desc: "Access to top-tier skilled professionals." },
      { icon: Handshake, title: "Government Liaison", desc: "Compliance & incentives navigation." },
      { icon: Network, title: "Networking", desc: "Connect with peers, partners & investors." },
    ],
    closing: "Join Dubai's dynamic tech community and unlock full potential.",
  },
  {
    icon: Building2,
    title: "Real Estate",
    intro: "Dubai stands as a symbol of architectural marvels and visionary urban planning. We guide you toward lucrative opportunities across all sectors.",
    image: realestate,
    features: [
      { icon: Gem, title: "Off-Market Deals", desc: "Access to high-potential properties not available to the public." },
      { icon: Search, title: "Due Diligence", desc: "Transparency, risk mitigation & informed choices." },
      { icon: TrendingUp, title: "Investment Strategies", desc: "Aligned with financial goals & risk tolerance." },
      { icon: Globe, title: "Global Expertise", desc: "Identify emerging trends and high-yield prospects." },
    ],
    closing: "We craft tailor-made property portfolios for maximum appreciation.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    intro: "Revolutionizing healthcare through technology, applications, services, and collaborations. We invest in digital health & exceptional care providers.",
    image: HealthCare,
    features: [
      { icon: MonitorSmartphone, title: "HealthTech & Apps", desc: "Telemedicine, monitoring tools, medication management." },
      { icon: UserRound, title: "Provider Investments", desc: "Elevating patient wellbeing & operational excellence." },
      { icon: HeartHandshake, title: "Collaborations", desc: "Combining expertise & resources across Middle East." },
      { icon: BarChart3, title: "Turnaround Investments", desc: "Transforming struggling medical entities." },
      { icon: Stethoscope, title: "Empowering Professionals", desc: "Tools & tech for high-quality care." },
    ],
    closing: "Creating a healthier, more connected world where innovation meets compassionate care.",
  },
];

const DivisionCard = ({ div, index }) => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const [expanded, setExpanded] = useState(false);
  const [highlighted, setHighlighted] = useState(false);
  const visibleFeatures = expanded ? div.features : div.features.slice(0, 3);

  const cardId = `division-${div.title.toLowerCase().replace(/\s+/g, "-")}`;

  useEffect(() => {
    const handleHighlight = () => {
      setHighlighted(true);
      setTimeout(() => setHighlighted(false), 2000);
    };
    const el = document.getElementById(cardId);
    if (el) el.addEventListener("highlight-card", handleHighlight);
    return () => { if (el) el.removeEventListener("highlight-card", handleHighlight); };
  }, [cardId]);

  return (
    <div
      id={cardId}
      ref={ref}
      className={`group relative bg-white dark:bg-gray-900 rounded-3xl border overflow-hidden transition-all duration-700 hover:shadow-2xl ${
        highlighted ? "border-[var(--brand-color)] shadow-2xl shadow-[var(--brand-color)]/20 ring-2 ring-[var(--brand-color)]/30" : "border-gray-200 dark:border-gray-800"
      } ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-14"
      }`}
      style={{ transitionDelay: isVisible ? `${index * 180}ms` : "0ms" }}
    >
      {/* Top gradient accent */}
      <div 
        className="absolute inset-x-0 top-0 h-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(to right, ${BRAND_COLOR}1A, ${BRAND_COLOR}0D)` }}
      />

      {div.image && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={div.image}
            alt={`${div.title} - Dubai skyline`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
            width={1024}
            height={640}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/15 via-white/5 to-transparent dark:from-gray-900/60 dark:via-gray-900/30" />
        </div>
      )}

      <div className="p-7 md:p-8">
        <div className="flex items-center gap-4 mb-5">
          <div 
            className="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
            style={{ backgroundColor: `${BRAND_COLOR}26`, color: BRAND_COLOR }}
          >
            <div.icon className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-bold" style={{ color: PRIMARY_TEXT_COLOR }}>{div.title}</h2>
        </div>

        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">{div.intro}</p>

        <div className="space-y-3 mb-5">
          {visibleFeatures.map((f, i) => (
            <div
              key={f.title}
              className={`flex items-start gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-400 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
              }`}
              style={{ transitionDelay: isVisible ? `${300 + index * 180 + i * 60}ms` : "0ms" }}
            >
              <f.icon className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: BRAND_COLOR }} />
              <div>
                <span className="text-sm font-semibold" style={{ color: PRIMARY_TEXT_COLOR }}>{f.title}</span>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {div.features.length > 3 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1.5 text-sm font-medium transition-colors mb-5"
            style={{ color: BRAND_COLOR }}
          >
            {expanded ? "Show less" : `+${div.features.length - 3} more`}
            <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${expanded ? "rotate-90" : ""}`} />
          </button>
        )}

        <p className="text-xs text-gray-500 dark:text-gray-400 italic border-t border-gray-200 dark:border-gray-800 pt-4">{div.closing}</p>
      </div>
    </div>
  );
};

const DivisionsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  // Set CSS variable for the brand color (used in ring/border effects)
  useEffect(() => {
    document.documentElement.style.setProperty('--brand-color', BRAND_COLOR);
  }, []);

  return (
    <section className="relative py-20 -mt-20 md:py-28 bg-white dark:bg-gray-950 overflow-hidden">
      {/* Background decorative blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full blur-3xl animate-pulse"
          style={{ backgroundColor: `${BRAND_COLOR}0D`, animationDuration: '12s' }}
        />
        <div 
          className="absolute bottom-20 left-0 w-96 h-96 rounded-full blur-3xl animate-pulse"
          style={{ backgroundColor: `${BRAND_COLOR}1A`, animationDuration: '8s', animationDelay: '3s' }}
        />
      </div>

      <div className="container relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-14">
          <span
            className="inline-block text-sm font-semibold tracking-wider uppercase mb-3 transition-all duration-700"
            style={{ color: BRAND_COLOR }}
          >
            What We Do
          </span>
          <h2
            className={`text-3xl md:text-5xl font-bold mb-4 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ color: PRIMARY_TEXT_COLOR }}
          >
            Our Divisions
          </h2>
          <p
            className={`text-gray-600 dark:text-gray-400 max-w-[600px] mx-auto text-lg transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Delivering specialised excellence across Technology, Real Estate, and Healthcare — powered by J&F Holdings' investment expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {divisions.map((div, i) => (
            <DivisionCard key={div.title} div={div} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default DivisionsSection;