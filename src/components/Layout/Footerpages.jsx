import React from "react";
import { ArrowUp } from "lucide-react";

const FooterPages = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-0 pt-8 pb-6 px-4 sm:px-6 md:px-8 lg:px-30 border-t  bg-[#5A6D91] border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white w-full overflow-hidden">
      <div className="text-center sm:text-left">
        © 2026 J&F Holdings LLC. All rights reserved.
      </div>
      <button
        onClick={scrollToTop}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-slate-200 text-[#4C5F7F] hover:bg-blue-50 hover:border-blue-200 transition-all duration-300 shadow-sm cursor-pointer"
        aria-label="Back to top"
      >
        <ArrowUp className="w-4 h-4" />
        <span>Back to top</span>
      </button>
    </footer>
  );
};

export default FooterPages;