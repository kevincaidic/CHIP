import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "../data";

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "hero", label: "Intro" },
    { id: "about", label: "Story" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Case Studies" },
    { id: "certificates", label: "Credentials" },
    { id: "contact", label: "Inquire" },
  ];

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#0A0A0C]/80 backdrop-blur-md border-b border-white/[0.05] py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo Branding */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick("hero")}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 via-rose-500 to-indigo-600 flex items-center justify-center p-[1px] shadow-lg shadow-amber-500/10">
            <div className="w-full h-full bg-[#0A0A0C] rounded-[11px] flex items-center justify-center">
              <span className="font-mono text-sm font-black tracking-tighter bg-gradient-to-r from-amber-400 to-rose-400 bg-clip-text text-transparent">
                AJS
              </span>
            </div>
          </div>
          <div>
            <h1 className="text-white font-medium tracking-tight text-sm">ARVIN JOHN C. SISON</h1>
            <p className="text-[10px] text-gray-500 font-mono tracking-wider uppercase">IT Professional</p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-white/[0.02] border border-white/[0.05] rounded-full p-1.5 backdrop-blur-sm">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`relative px-4 py-1.5 rounded-full text-xs transition-colors duration-300 font-medium ${
                activeSection === item.id ? "text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeNavBackground"
                  className="absolute inset-0 bg-white/[0.06] border border-white/[0.08] rounded-full z-[-1]"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              {item.label}
            </button>
          ))}
        </nav>

        {/* Availability & Action Buttons */}
        <div className="hidden sm:flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] font-mono text-emerald-400 font-medium">Available for select projects</span>
          </div>
          
          <button
            onClick={() => handleNavClick("contact")}
            className="flex items-center gap-1.5 px-4 py-2 bg-white text-black hover:bg-amber-400 text-xs font-semibold rounded-full transition-all duration-300 group shadow-lg shadow-white/5 shadow-amber-400/0 hover:shadow-amber-400/15"
          >
            Start Project
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-gray-400 hover:text-white lg:hidden transition-colors"
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 w-full bg-[#0A0A0C]/95 backdrop-blur-lg border-b border-white/[0.08] py-8 px-6 lg:hidden flex flex-col gap-6"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left text-lg font-medium py-1 transition-colors ${
                    activeSection === item.id
                      ? "text-amber-400 pl-2 border-l border-amber-400"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Availability details inside drawer */}
            <div className="border-t border-white/[0.05] pt-6 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs text-emerald-400 font-mono">{PERSONAL_INFO.availabilityText}</span>
              </div>
              <button
                onClick={() => handleNavClick("contact")}
                className="w-full py-3 bg-white text-black hover:bg-amber-400 font-bold rounded-xl text-center self-center transition-all flex items-center justify-center gap-2"
              >
                Inquire Now
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
