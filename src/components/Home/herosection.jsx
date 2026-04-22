import React, { useEffect, useRef } from 'react';
import { ArrowRight } from "lucide-react";
import herovideo from "../../assets/hero-dubai-video.mp4";

const HeroSection = () => {

   useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);
  
  const videoRef = useRef(null);

  useEffect(() => {
    // Force video to start loading immediately
    if (videoRef.current) {
      videoRef.current.load();
      // Attempt to play as soon as enough data is available
      videoRef.current.play().catch(e => console.log("Autoplay prevented:", e));
    }
  }, []);

  const scrollToElement = (elementId) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToAbout = () => scrollToElement('about-section');

  return (
    <section id="home" className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
      {/* NO fallback div – no black background whatsoever */}
      
      {/* Video – preload aggressively, remove any possible background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          ref={videoRef}
          src={herovideo}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"          // Load the whole video as fast as possible
          className="w-full h-full object-cover"
          style={{ backgroundColor: 'transparent' }} // Tries to avoid black (limited effect)
        />
      </div>

      {/* Keep gradient overlay for text readability – but if you want "no color", remove it */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/80" />

      {/* Rest of your content... */}
      <div className="container relative z-10 mx-auto px-4 sm:px-0 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-white/90 text-xs font-bold tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Est. 2004 – Dubai, UAE
          </span>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white drop-shadow-lg">
            Investment Management<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              Redefining Excellence
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed font-light">
            J&F Holdings LLC is a premier investment firm active in principal investments,
            capital markets, and real estate. We bridge global opportunities with the dynamism of Dubai.
          </p>
        </div>
      </div>

      <div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 cursor-pointer z-20"
        onClick={scrollToAbout}
        aria-label="Move to next section"
        role="button"
      >
        <div className="animate-move-up-down">
          <ArrowRight
            className="w-6 h-6 text-white/80 hover:text-white transition-colors"
            style={{ transform: 'rotate(90deg)' }}
          />
        </div>
      </div>

      <style>{`
        @keyframes moveUpDown {
          0% { transform: translateY(0); }
          50% { transform: translateY(12px); }
          100% { transform: translateY(0); }
        }
        .animate-move-up-down {
          animation: moveUpDown 1.5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;