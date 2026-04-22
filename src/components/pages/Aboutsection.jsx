import React, { useEffect } from "react";
import {
  Building2,
  TrendingUp,
  Briefcase,
  Handshake,
  Star,
  Trophy,
  ShieldCheck,
  User,
  Award,
  BriefcaseBusiness,
} from "lucide-react";
import { motion } from "framer-motion";
import FooterPages from "../Layout/Footerpages";
import faisalimg from "../../assets/faisal-belhoul.jpg";

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const AboutSection = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const highlights = [
    {
      icon: <Building2 className="w-6 h-6 text-blue-600" />,
      title: "Dubai HQ",
      description: "Strategic global gateway with visionary economic policies",
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-purple-600" />,
      title: "High-Growth Focus",
      description: "Long-term value creation across emerging & established markets",
    },
    {
      icon: <Briefcase className="w-6 h-6 text-indigo-600" />,
      title: "Diversified Portfolio",
      description: "Principal investments, capital markets & real estate",
    },
    {
      icon: <Handshake className="w-6 h-6 text-blue-600" />,
      title: "Partnership Driven",
      description: "Building lasting relationships with excellence & integrity",
    },
  ];

  const chairmanAchievements = [
    "25+ years in entrepreneurship and as an investor across a wide range of leading fields and geographies.",
    "Vice Chairman of Dubai Chambers, founder and leader of both Ithmar Capital and Amanat Holdings.",
    "Currently a Board Member of Dubai Chambers and Chairman of J&F Holdings.",
    "Vice Chairman and Senior Advisor at Speedinvest Growth Markets Fintech Fund.",
    "Led successful listing of a FTSE 250 healthcare company on the London Stock Exchange.",
    "Named one of the top 100 Executives in the Gulf region by Arabian Business.",
    "Judge in Shark Tank Dubai Seasons 1, 2, and 3.",
  ];

  return (
    <div id="about-section-root" className="w-full min-h-screen flex flex-col">
      {/* 
          FIX: Added 'overflow-hidden' to this section.
          This prevents the animated background blobs from creating an unwanted 
          horizontal scrollbar, while allowing the page to scroll vertically naturally.
      */}
      <section className="relative mt-16 py-24 md:py-16 w-full overflow-hidden text-[#4C5F7F] bg-slate-50">
        
        {/* LIGHT MODE ANIMATED BACKGROUND: "Soft Pastel Flow" */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {/* Moving Gradient Blob 1: Soft Blue */}
          <motion.div
            animate={{
              scale: [1, 1.4, 1],
              x: [0, 100, 0],
              y: [0, -80, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
            className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-100/60 rounded-full blur-[100px]"
          />

          {/* Moving Gradient Blob 2: Soft Purple */}
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              x: [0, -100, 0],
              y: [0, 80, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute bottom-[-10%] right-[-10%] w-[700px] h-[700px] bg-purple-100/60 rounded-full blur-[100px]"
          />

          {/* Moving Gradient Blob 3: Soft Cyan */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, 50, 0],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
              delay: 2,
            }}
            className="absolute top-[40%] left-[30%] w-[400px] h-[400px] bg-cyan-100/60 rounded-full blur-[90px]"
          />

          {/* Subtle Texture Overlay */}
          <div className="absolute inset-0 opacity-[0.4] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-multiply"></div>
        </div>

        <div className="container relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <span className="inline-block text-xs md:text-sm font-bold text-[#4C5F7F] tracking-widest uppercase mb-4 border border-slate-300 bg-white px-5 py-2 rounded-full shadow-sm">
              Who We Are
            </span>
            <h2
              className="text-4xl md:text-6xl font-bold mb-6 tracking-tight"
              style={{ color: '#4C5F7F' }}
            >
              About J&F Holdings LLC
            </h2>
            <div
              className="w-24 h-1 mx-auto rounded-full"
              style={{ backgroundColor: '#4C5F7F' }}
            />
          </motion.div>

          {/* Main Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-3xl mx-auto text-center mb-20"
          >
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
              Incorporated in <span className="text-[#4C5F7F] font-semibold">Dubai, UAE</span>,
              J&F Holdings LLC is a diversified investment firm operating at the
              intersection of principal investments, capital markets, and real
              estate. We leverage strategic positions in dynamic financial hubs
              to deliver sustainable, long-term growth.
            </p>
          </motion.div>

          {/* Highlights Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{
                  y: -5,
                  boxShadow:
                    "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                }}
                className="group relative bg-white rounded-2xl p-8 text-center border border-slate-200 transition-all duration-300"
              >
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-slate-50 mb-6 border border-slate-100 group-hover:bg-blue-50 group-hover:border-blue-100 transition-all duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-[#4C5F7F] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Two-Column Value Statement */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-10 mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-2xl p-8 md:p-10 border border-slate-200 hover:border-blue-300 transition-colors duration-500 shadow-sm hover:shadow-md"
            >
              <h3 className="text-xl font-bold text-[#4C5F7F] mb-5 flex items-center gap-3">
                <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                  <TrendingUp size={20} />
                </div>
                Our Philosophy
              </h3>
              <p className="text-slate-600 leading-relaxed">
                We focus on <span className="text-[#4C5F7F] font-medium">precision and growth</span>.
                By combining sophisticated market strategies with deep regional
                expertise, we identify high-value opportunities in liquidity
                solutions, asset management, and exclusive real estate.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-2xl p-8 md:p-10 border border-slate-200 hover:border-purple-300 transition-colors duration-500 shadow-sm hover:shadow-md"
            >
              <h3 className="text-xl font-bold text-[#4C5F7F] mb-5 flex items-center gap-3">
                <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
                  <Handshake size={20} />
                </div>
                Our Commitment
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Beyond capital, we provide{" "}
                <span className="text-[#4C5F7F] font-medium">
                  strategic partnership
                </span>
                . We drive innovation across markets, ensuring every venture
                aligns with our core values of excellence, integrity, and
                sustainable impact.
              </p>
            </motion.div>
          </div>

          {/* Suitable Heading for Chairman's Portfolio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-8"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-[#4C5F7F]">Chairman's Portfolio</h3>
            <div
              className="w-16 h-0.5 mx-auto mt-3 rounded-full"
              style={{ backgroundColor: '#4C5F7F' }}
            />
          </motion.div>

          {/* Chairman's Profile Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-20"
          >
            <div className="grid md:grid-cols-3 gap-0">
              <div className="md:col-span-1 bg-gradient-to-br from-blue-50 to-indigo-50 overflow-hidden">
                <img
                  src={faisalimg}
                  alt="Chairman Faisal Belhoul"
                  className="w-full h-full object-cover md:min-h-full"
                />
              </div>
              <div className="md:col-span-2 p-8 md:p-10">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <h3 className="text-2xl md:text-3xl font-bold" style={{ color: '#4C5F7F' }}>
                    Faisal Belhoul
                  </h3>
                  <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 text-xs font-semibold px-3 py-1.5 rounded-full">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    Top 100 Gulf Executives
                  </span>
                </div>
                <p className="mb-6 border-l-4 border-blue-500 pl-4 italic" style={{ color: '#4C5F7F' }}>
                  Chairman of J&F Holdings | Vice Chairman of Dubai Chambers | Investor & Entrepreneur
                </p>
                <div className="space-y-3">
                  {chairmanAchievements.map((achievement, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <div className="flex-shrink-0 mt-1">
                        {idx === 5 ? (
                          <Trophy className="w-5 h-5 text-amber-500" />
                        ) : idx === 6 ? (
                          <ShieldCheck className="w-5 h-5 text-purple-500" />
                        ) : (
                          <BriefcaseBusiness className="w-5 h-5 text-blue-500" />
                        )}
                      </div>
                      <p className="text-[#4C5F7F] text-sm md:text-base leading-relaxed">
                        {achievement}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 bg-slate-100 text-[#4C5F7F] text-xs px-3 py-1.5 rounded-full">
                    <User className="w-3.5 h-3.5" />
                    Shark Tank Dubai Judge (S1–S3)
                  </span>
                  <span className="inline-flex items-center gap-2 bg-slate-100 text-[#4C5F7F] text-xs px-3 py-1.5 rounded-full">
                    <Award className="w-3.5 h-3.5" />
                    FTSE 250 Listing Leader
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          
        </div>
      </section>

      {/* FOOTER */}
      <FooterPages />
    </div>
  );
};

export default AboutSection;