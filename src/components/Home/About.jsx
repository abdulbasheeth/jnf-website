import React from 'react';

const About = () => {
  return (
    <>
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes fadeInLeft {
            from {
              opacity: 0;
              transform: translateX(-40px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          @keyframes fadeInRight {
            from {
              opacity: 0;
              transform: translateX(40px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          @keyframes softGlow {
            0% {
              box-shadow: 0 10px 30px -10px rgba(15, 44, 89, 0.1);
            }
            100% {
              box-shadow: 0 20px 40px -12px rgba(15, 44, 89, 0.25);
            }
          }
          .animate-fade-in-up {
            animation: fadeInUp 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
          }
          .animate-fade-in-left {
            animation: fadeInLeft 0.7s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
          }
          .animate-fade-in-right {
            animation: fadeInRight 0.7s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
          }
          .delay-100 {
            animation-delay: 0.1s;
          }
          .delay-200 {
            animation-delay: 0.2s;
          }
          .delay-300 {
            animation-delay: 0.3s;
          }
          .card-glow {
            animation: softGlow 0.6s ease-out forwards;
          }
        `}
      </style>

      <div className="relative py-20 bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100/30 rounded-full blur-3xl -z-0"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-100/20 rounded-full blur-3xl -z-0"></div>

        <div className="max-w-6xl mx-auto px-6 md:px-10 relative z-10">
          {/* Title with refined styling */}
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#0F2C59] to-[#1E4A7A] inline-block">
              About J&F Holdings LLC
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#0F2C59] to-[#3B82F6] mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 mt-3 text-sm uppercase tracking-wider font-medium">
              Excellence • Integrity • Innovation
            </p>
          </div>

          {/* Main card: Image left + Content right */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-white/50 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-200/40 card-glow">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              {/* Left side - Dubai relevant image */}
              <div className="relative group overflow-hidden h-full min-h-[400px] animate-fade-in-left">
                <img
                  src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800&q=80"
                  alt="Dubai skyline with Burj Khalifa and modern financial district - headquarters of J&F Holdings LLC"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-5 left-5 right-5 bg-white/90 backdrop-blur-sm p-3 rounded-lg translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-xs font-semibold text-[#0F2C59]">Dubai, UAE — Global Gateway for Investment & Innovation</p>
                </div>
              </div>

              {/* Right side - Content */}
              <div className="p-8 md:p-10 flex flex-col justify-center space-y-6 bg-white">
                <div className="animate-fade-in-right delay-100">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-8 h-0.5 bg-[#0F2C59] rounded-full"></span>
                    <span className="text-xs font-semibold text-[#0F2C59] uppercase tracking-wider">Who We Are</span>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                    Incorporated in Dubai, UAE, J&F Holdings LLC is a diversified investment firm operating at the intersection of principal investments, capital markets, and real estate. Headquartered in one of the world's most dynamic financial hubs, we leverage Dubai's strategic position as a global gateway — benefiting from its economic stability, visionary policies, and world-class infrastructure.
                  </p>
                </div>

                <div className="animate-fade-in-right delay-200">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-8 h-0.5 bg-[#0F2C59] rounded-full"></span>
                    <span className="text-xs font-semibold text-[#0F2C59] uppercase tracking-wider">Our Approach</span>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                    Our approach centers on long-term value creation across high-growth industries, drawing on deep regional expertise and sophisticated market strategies. From liquidity solutions and asset management to residential, commercial, and mixed-use real estate investments with exclusive off-market access, we deliver sustainable growth across every vertical we touch.
                  </p>
                </div>

                <div className="animate-fade-in-right delay-300">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-8 h-0.5 bg-[#0F2C59] rounded-full"></span>
                    <span className="text-xs font-semibold text-[#0F2C59] uppercase tracking-wider">Our Commitment</span>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                    At J&F Holdings, we don't just invest — we build lasting partnerships and drive innovation across emerging and established markets, ensuring every opportunity is aligned with our commitment to excellence and integrity.
                  </p>
                </div>

                {/* Stats */}
                <div className="pt-4 mt-2 border-t border-gray-100 flex flex-wrap gap-6 justify-start animate-fade-in-right delay-300">
                  <div>
                    <p className="text-2xl font-bold text-[#0F2C59]">$500M+</p>
                    <p className="text-xs text-gray-500">Assets Under Management</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#0F2C59]">15+</p>
                    <p className="text-xs text-gray-500">Global Partnerships</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#0F2C59]">10+</p>
                    <p className="text-xs text-gray-500">Years of Excellence</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;