import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface PreloaderProps {
  onComplete: () => void;
  key?: string;
}

const LOADING_STATUSES = [
  "Initializing portfolio system...",
  "Loading project data...",
  "Rendering components...",
  "Fetching credentials...",
  "Optimizing interface...",
  "Establishing connections...",
  "Portfolio ready..."
];

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [statusIdx, setStatusIdx] = useState(0);

  useEffect(() => {
    // Elegant status sequence
    const statusInterval = setInterval(() => {
      setStatusIdx((prev) => (prev < LOADING_STATUSES.length - 1 ? prev + 1 : prev));
    }, 300);

    // Highly authentic percentage loader with micro-stutters
    let currentProgress = 0;
    const progressInterval = setInterval(() => {
      const increment = Math.floor(Math.random() * 8) + 2; // Increments of 2-10%
      currentProgress += increment;

      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(progressInterval);
        clearInterval(statusInterval);
        setTimeout(() => {
          onComplete();
        }, 400); // Slight pause at 100% for impact
      }
      setProgress(currentProgress);
    }, 70);

    return () => {
      clearInterval(statusInterval);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <motion.div
      id="preloader"
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        y: -30,
        transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } 
      }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#070709] select-none overflow-hidden"
    >
      {/* Visual Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-amber-500/[0.03] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-rose-500/[0.02] rounded-full blur-[120px] pointer-events-none" />

      {/* Main Content Card */}
      <div className="flex flex-col items-center justify-center max-w-sm px-6 text-center">
        
        {/* Animated Custom Logo */}
        <div className="relative mb-8 w-24 h-24 flex items-center justify-center">
          {/* Inner ring pulse */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1.1, opacity: [0.1, 0.4, 0.1] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full border border-amber-400/[0.08]" 
          />
          
          {/* Dynamic rotating outer accent ring */}
          <motion.svg 
            viewBox="0 0 100 100" 
            className="absolute inset-0 w-full h-full -rotate-90"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
          >
            <circle 
              cx="50" 
              cy="50" 
              r="45" 
              fill="transparent" 
              className="stroke-white/[0.03]" 
              strokeWidth="1.5" 
            />
            <motion.circle 
              cx="50" 
              cy="50" 
              r="45" 
              fill="transparent" 
              className="stroke-amber-400/40" 
              strokeWidth="2"
              strokeDasharray="283"
              animate={{ strokeDashoffset: 283 - (283 * progress) / 100 }}
              transition={{ ease: "easeInOut" }}
            />
          </motion.svg>

          {/* Logo Brand Typography */}
          <motion.span 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-xl font-bold tracking-tight text-white mb-0.5"
          >
            AJS
          </motion.span>
        </div>

        {/* Brand Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="mb-8"
        >
          <h2 className="font-mono text-xs text-amber-400 tracking-widest uppercase font-bold mb-1">
            IT Professional Portfolio
          </h2>
          <h1 className="font-sans text-xl font-medium text-white/90 tracking-wide font-medium">
            Arvin John C. Sison
          </h1>
        </motion.div>

        {/* Loading Progress Bar & Percentage */}
        <div className="w-64 mb-6">
          <div className="flex items-center justify-between mb-2">
            <AnimatePresence mode="wait">
              <motion.span 
                key={statusIdx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="font-mono text-[10px] text-gray-500 font-bold uppercase tracking-wider text-left block max-w-[190px] truncate"
              >
                {LOADING_STATUSES[statusIdx]}
              </motion.span>
            </AnimatePresence>
            <span className="font-mono text-xs font-black text-white ml-2 bg-white/[0.03] border border-white/[0.04] px-1.5 py-0.5 rounded">
              {progress}%
            </span>
          </div>
          
          <div className="w-full h-[3px] bg-white/[0.04] rounded-full overflow-hidden relative">
            <motion.div 
              className="h-full bg-gradient-to-r from-amber-400 via-amber-300 to-rose-400 rounded-full"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeInOut" }}
            />
          </div>
        </div>

        {/* Minimal Bottom Encryption Line */}
        <div className="flex items-center gap-1.5 justify-center opacity-40">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-mono text-[9px] text-gray-400 tracking-wider uppercase">
            Arvin John Sison Portfolio v1.0 // IT Professional
          </span>
        </div>

      </div>
    </motion.div>
  );
}
