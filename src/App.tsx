import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import Preloader from "./components/Preloader";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import FeaturedProjects from "./components/FeaturedProjects";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("hero");

  // Prevent scroll during initial load sequences
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isLoading]);

  // Track scroll positions to update the sticky navbar active state dynamically
  useEffect(() => {
    const sections = ["hero", "about", "skills", "projects", "certificates", "contact"];
    const sectionElements = sections.map((id) => document.getElementById(id));

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset for accuracy

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sectionElements[i];
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div id="portfolio-root" className="min-h-screen bg-[#0A0A0C] text-white selection:bg-amber-400 selection:text-black antialiased font-sans">
      
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader key="preloader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Absolute Noise Shader background simulation */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] z-50 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />


      {/* Floating Header Navigation */}
      <Header activeSection={activeSection} />

      {/* Primary Section Blocks */}
      <main>
        <Hero />
        <About />
        <Skills />
        <FeaturedProjects />
        <Certificates />
        <Contact />
      </main>

      {/* Sleek footer section */}
      <footer className="bg-[#070709] border-t border-white/[0.04] py-16 text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <h4 className="font-mono text-sm font-black text-white tracking-widest uppercase">ARVIN JOHN C. SISON</h4>
            <p className="text-xs text-gray-500 font-mono mt-1">IT Professional & Web Developer</p>
          </div>

          <div className="text-center md:text-right">
            <p className="text-xs text-gray-500 font-mono">
              &copy; {new Date().getFullYear()} Arvin John C. Sison. Built with React, Vite & Tailwind.
            </p>
            <p className="text-[10px] text-gray-600 font-mono mt-1">
              Validated spatial tokens. Auth encrypted.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
