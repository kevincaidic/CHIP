import { motion } from "motion/react";
import { ArrowDown, Mail, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function Hero() {
  const handleScrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  const handleScrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#0A0A0C]">
      {/* Immersive background glow effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-gradient-to-br from-amber-600/15 to-transparent blur-[120px] rounded-full" />
      <div className="absolute bottom-[10%] right-[-10%] w-[60%] h-[60%] bg-gradient-to-tr from-rose-600/10 to-indigo-600/10 blur-[150px] rounded-full" />
      
      {/* Ambient background geometry lines */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left side: Premium typography & action sets */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-white/[0.04] border border-white/[0.08] backdrop-blur-md rounded-full w-fit mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 animate-pulse" />
            <span className="text-[10px] sm:text-xs font-mono tracking-wide text-amber-200">
              {PERSONAL_INFO.title}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl xl:text-7xl font-sans font-black tracking-tight text-white leading-none mb-6 prose"
          >
            Crafting Digital <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-white via-amber-200 to-rose-400 bg-clip-text text-transparent">
              Ecosystems
            </span>{" "}
            & Spatial UIs
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-400 text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-xl mb-10"
          >
            Hey, I'm <span className="text-white font-medium">{PERSONAL_INFO.name}</span>. I design award-winning, zero-friction, tactile interfaces in spatial environments, AR operating systems, and complex financial ledgers.
          </motion.p>

          {/* Action layout */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <button
              onClick={handleScrollToProjects}
              className="px-8 py-4 bg-gradient-to-r from-amber-400 over to-rose-500 hover:from-amber-300 hover:to-rose-400 text-black font-semibold text-sm rounded-xl transition-all duration-300 shadow-xl shadow-amber-500/10 hover:shadow-amber-500/20 hover:scale-[1.02] flex items-center justify-center gap-2 group cursor-pointer"
            >
              Explore Case Studies
              <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-300" />
            </button>
            
            <button
              onClick={handleScrollToContact}
              className="px-8 py-4 bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] hover:border-white/[0.15] text-white font-medium text-sm rounded-xl transition-all duration-300 backdrop-blur-sm hover:scale-[1.02] flex items-center justify-center gap-2 group cursor-pointer"
            >
              Inquire Design Contract
              <Mail className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </motion.div>

          {/* Real Metrics Highlight */}
        </div>

        {/* Right side: Sleek floating framed portrait container */}
        <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2 w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-[280px] sm:w-[320px] md:w-[350px] lg:w-full max-w-[420px] aspect-[3/4]"
          >
            {/* Visual Glass background frames */}
            <div className="absolute inset-0 bg-gradient-to-b from-amber-400/20 via-rose-500/10 to-indigo-600/20 rounded-[32px] p-[1.5px] rotate-3 blur-sm" />
            <div className="absolute inset-0 bg-[#121215] rounded-[32px] overflow-hidden border border-white/[0.08] shadow-2xl shadow-black/80 flex items-center justify-center">
              
              <img
                src={PERSONAL_INFO.portraitImage}
                alt={PERSONAL_INFO.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-700 ease-in-out hover:scale-105"
              />

              {/* Atmospheric lighting filter */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent pointer-events-none" />

              {/* Spatial Overlay UI - Floats in context */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-black/60 border border-white/[0.1] backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[9px] font-mono text-amber-400 uppercase tracking-wider">Currently Shipped</p>
                    <h4 className="text-white font-medium text-xs">Spatial OS Beta-V1</h4>
                  </div>
                  <div className="px-2 py-1 rounded bg-[#0A0A0C] border border-white/[0.05] text-[10px] font-mono text-gray-400 flex items-center gap-1">
                    Live <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                </div>
              </div>
            </div>

            {/* Glowing Accent Ring floating in 3D */}
            <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-amber-500/10 border border-amber-400/20 blur-md pointer-events-none animate-bounce" style={{ animationDuration: '6s' }} />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
