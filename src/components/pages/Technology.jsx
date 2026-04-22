import { useEffect } from "react"; // ✅ added for scroll reset
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUp, Gem, Search, TrendingUp, Globe, Building2, MapPin, Award, Zap } from "lucide-react";
import { useScrollAnimation } from "../ui/useScrollAnimation";
import heroImg from "../../assets/tech-hero.jpg";
import teamImg from "../../assets/tech-team.jpg";
import FloatingButtons from "../ui/FloattingButtons";

const services = [
  { icon: Gem, title: "Business Incorporation", desc: "Hassle-free licensing via our own license, enabling immediate operation in Dubai's thriving ecosystem. We handle all regulatory requirements so you can focus on building." },
  { icon: Search, title: "Office Space Solutions", desc: "Modern, fully-equipped workspaces in prime Dubai locations. From hot desks to private offices, we provide environments that foster productivity and innovation." },
  { icon: TrendingUp, title: "Relocation Support", desc: "End-to-end transition assistance for teams and employees. Visa processing, housing, schooling — we ensure a seamless move to Dubai." },
  { icon: Globe, title: "Talent Acquisition", desc: "Access to a global pool of top-tier skilled professionals. Our recruitment network spans across the Middle East, Europe, and Asia." },
  { icon: Building2, title: "Government Liaison", desc: "Expert navigation of compliance requirements and government incentives. We maintain strong relationships with Dubai's regulatory bodies." },
  { icon: MapPin, title: "Networking & Partnerships", desc: "Connect with industry peers, strategic partners, and investors through our curated events and private introductions." },
];

const stats = [
  { icon: Award, value: "50+", label: "Tech Companies Onboarded" },
  { icon: Gem, value: "99.9%", label: "Infrastructure Uptime" },
  { icon: TrendingUp, value: "100%", label: "Compliance Rate" },
  { icon: Globe, value: "30+", label: "Countries Served" },
];

const Technology = () => {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation(0.1);
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation(0.1);
  const { ref: servicesRef, isVisible: servicesVisible } = useScrollAnimation(0.1);
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation(0.1);

  // ✅ Force scroll to top whenever this component mounts (i.e., navigation to this page)
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased selection:bg-amber-200">
      {/* Google Fonts Import - same as Real Estate */}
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
        `}
      </style>

      {/* Hero Section */}
      <section className="relative h-[75vh] min-h-[600px] flex items-center overflow-hidden">
        <img src={heroImg} alt="Technology division" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
        
        {/* Gradient Overlay using Real Estate accent color #C49A6C */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-[#C49A6C]/95 via-[#C49A6C]/50 to-transparent z-0 pointer-events-none" />

        <div ref={heroRef} className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center">
          <div className="max-w-3xl">
            <Link to="/" className={`hero-back-link inline-flex items-center gap-2 transition-all duration-500 mb-6 group text-white/90 hover:text-white ${heroVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}>
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform text-[#C49A6C]" />
              Back to Home
            </Link>
            
            <h1 className={`hero-heading text-4xl md:text-5xl lg:text-6xl mb-5 max-w-3xl leading-tight text-white transition-all duration-700 delay-100 ${heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              Powering Innovation in <span style={{ color: '#C49A6C' }}>Dubai's Tech Ecosystem</span>
            </h1>
            
            <p className={`hero-subtext text-base md:text-lg max-w-2xl leading-relaxed text-white/90 transition-all duration-700 delay-200 ${heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              Dubai's strategic location, economic stability, and forward-looking policies make it the ideal launchpad for technology companies. We bridge international tech firms with Dubai's vibrant ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section - Reduced size */}
      <section ref={statsRef} className="py-16 bg-white border-y border-slate-200">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center text-center p-2 transition-all duration-700 ${statsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: statsVisible ? `${i * 100}ms` : "0ms" }}
              >
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center mb-3 text-[#C49A6C]">
                  <stat.icon className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <div className="text-2xl md:text-3xl font-bold tracking-tight" style={{ color: '#4C5F7F' }}>{stat.value}</div>
                <div className="text-xs font-medium uppercase tracking-wider mt-1" style={{ color: '#4C5F7F' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} className="relative py-24 overflow-hidden bg-white">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div className="max-w-2xl">
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 tracking-tight transition-all duration-700 ${servicesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ color: '#4C5F7F' }}>
                Our Services
              </h2>
              <p className={`text-lg transition-all duration-700 delay-100 ${servicesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`} style={{ color: '#4C5F7F' }}>
                Comprehensive solutions designed to help technology companies establish, grow, and thrive in the Dubai market.
              </p>
            </div>
            <div className="hidden md:block h-px bg-slate-200 flex-1 ml-12 mb-2"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((svc, i) => (
              <div
                key={svc.title}
                className={`group relative p-8 rounded-3xl bg-slate-50 border border-slate-200 transition-all duration-500 ${servicesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                style={{ transitionDelay: servicesVisible ? `${200 + i * 80}ms` : "0ms" }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#C49A6C]/5 rounded-full blur-2xl -z-10 transition-transform duration-500 group-hover:scale-150" />
                
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-slate-100 flex items-center justify-center flex-shrink-0 text-[#C49A6C] group-hover:bg-[#C49A6C] group-hover:text-white transition-all duration-300">
                    <svc.icon className="w-7 h-7" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3" style={{ color: '#4C5F7F' }}>{svc.title}</h3>
                    <p className="leading-relaxed text-sm" style={{ color: '#4C5F7F' }}>{svc.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Removed "Learn More" button */}
      <section ref={ctaRef} className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className={`relative transition-all duration-700 ${ctaVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}>
              <div className="absolute -inset-4 bg-gradient-to-r from-[#C49A6C]/20 to-indigo-500/20 rounded-[2rem] blur-xl opacity-50"></div>
              <img src={teamImg} alt="Technology team collaboration" className="relative rounded-[2rem] w-full border border-white/20" loading="lazy" width={1024} height={640} />
            </div>
            
            <div className={`transition-all duration-700 delay-200 ${ctaVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}>
              <span className="text-[#C49A6C] font-bold tracking-widest text-xs uppercase mb-2 block">Let's Grow Together</span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight" style={{ color: '#4C5F7F' }}>Join Dubai's Dynamic Tech Community</h2>
              
              <div className="space-y-6 leading-relaxed mb-10" style={{ color: '#4C5F7F' }}>
                <p>
                  Whether you're a startup seeking a launchpad or an established enterprise looking to expand into the Middle East, J&F Holdings provides the infrastructure, connections, and expertise to make your vision a reality.
                </p>
                <p>
                  From initial setup to scaling operations, we're with you every step of the way — ensuring compliance, optimizing costs, and opening doors to new opportunities.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/#contact-section" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C49A6C] text-white rounded-full font-semibold text-lg transition-all hover:shadow-xl hover:-translate-y-1">
                  <Zap size={18} /> Get Started Today
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t backdrop-blur-sm py-8 px-6 lg:px-25" style={{ borderColor: '#4C5F7F20', backgroundColor: '#4C5F7F', color: 'white' }}>
        <div className="container mx-auto max-w-7xl flex flex-col sm:flex-row justify-between items-center gap-4">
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

export default Technology;