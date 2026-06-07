import { motion } from "motion/react";
import { X, Check, Award, Briefcase, Zap, ShieldCheck } from "lucide-react";
import { Project } from "../types";

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end overflow-hidden">
      {/* Dimmed glass background overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/85 backdrop-blur-sm"
      />

      {/* Slide-over panel container */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        className="relative w-full max-w-4xl h-full bg-[#0E0E11] border-l border-white/[0.06] overflow-y-auto z-10 shadow-2xl flex flex-col justify-between"
      >
        {/* Floating actions navbar */}
        <div className="sticky top-0 left-0 w-full bg-[#0E0E11]/80 backdrop-blur-md border-b border-white/[0.05] p-6 z-30 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase">CASE STUDY PORTAL</span>
            <h4 className="text-white text-base font-bold">{project.title}</h4>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/[0.03] hover:bg-white/[0.08] text-gray-400 hover:text-white transition-all cursor-pointer border border-white/[0.05]"
            aria-label="Close case study details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content body body */}
        <div className="p-6 md:p-12 space-y-12">
          
          {/* Main Cover Image Frame */}
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-white/[0.05] bg-[#121215]">
            <img
              src={project.image}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
          </div>

          {/* Quick facts meta bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 rounded-2xl bg-white/[0.015] border border-white/[0.04]">
            <div>
              <p className="text-[10px] font-mono text-gray-500 uppercase">CLIENT PARTNER</p>
              <h5 className="text-white text-xs sm:text-sm font-semibold mt-1">{project.client}</h5>
            </div>
            <div>
              <p className="text-[10px] font-mono text-gray-500 uppercase">SHIPPED DATE</p>
              <h5 className="text-white text-xs sm:text-sm font-semibold mt-1">{project.year}</h5>
            </div>
            <div>
              <p className="text-[10px] font-mono text-gray-500 uppercase">SYSTEM CATEGORY</p>
              <h5 className="text-white text-xs sm:text-sm font-semibold mt-1">{project.category}</h5>
            </div>
            <div>
              <p className="text-[10px] font-mono text-gray-500 uppercase">ROLE PLAYED</p>
              <h5 className="text-amber-400 text-xs sm:text-sm font-semibold mt-1">Lead/Principal</h5>
            </div>
          </div>

          {/* Project Overview */}
          <div className="space-y-4">
            <h5 className="text-white font-bold text-lg md:text-xl tracking-tight border-b border-white/[0.04] pb-3">Project Overview</h5>
            <p className="text-gray-300 font-light text-sm sm:text-base leading-relaxed">
              {project.overview}
            </p>
          </div>

          {/* Problem Statement & Solutions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-rose-500/[0.01] border border-rose-500/10">
              <h5 className="text-rose-400 font-bold text-sm sm:text-base uppercase tracking-wider mb-3">Core Problem Statement</h5>
              <p className="text-gray-300 font-light text-xs sm:text-sm leading-relaxed">
                {project.problem}
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-emerald-500/[0.01] border border-emerald-500/10">
              <h5 className="text-emerald-400 font-bold text-sm sm:text-base uppercase tracking-wider mb-3">Crafted Solution</h5>
              <p className="text-gray-300 font-light text-xs sm:text-sm leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Process Timeline Sections */}
          <div className="space-y-6">
            <h5 className="text-white font-bold text-lg md:text-xl tracking-tight border-b border-white/[0.04] pb-3">Design Methodology & Milestones</h5>
            
            <div className="space-y-6 relative pl-4 border-l border-white/[0.05]">
              {project.process.map((p, idx) => (
                <div key={idx} className="relative space-y-3">
                  {/* Small round node dot */}
                  <span className="absolute left-[-21px] top-1.5 w-2.5 h-2.5 rounded-full bg-amber-400 border border-[#0E0E11]" />
                  
                  <div>
                    <h6 className="text-[#0E0E11] font-bold text-xs bg-amber-400 px-2 py-0.5 rounded-full w-fit mb-1 font-mono">PHASE 0{idx + 1}</h6>
                    <h5 className="text-white font-bold text-base tracking-tight">{p.phase}</h5>
                  </div>
                  <p className="text-gray-400 font-light text-xs sm:text-sm leading-relaxed">
                    {p.description}
                  </p>
                  
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 pl-4 text-xs font-mono text-gray-500 list-disc">
                    {p.details.map((detail, dIdx) => (
                      <li key={dIdx}>{detail}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Quantitative Metrics section */}
          <div className="space-y-6">
            <h5 className="text-white font-bold text-lg md:text-xl tracking-tight border-b border-white/[0.04] pb-3">Verified Performance Outcomes</h5>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {project.outcomes.map((o, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-white/[0.01] border border-white/[0.04]">
                  <div className="text-3xl md:text-4xl font-black text-amber-400 tracking-tight">{o.metric}</div>
                  <div className="text-xs font-semibold text-white mt-2 mb-1">{o.label}</div>
                  <p className="text-gray-500 font-light text-xs leading-relaxed">{o.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Toolchain Used Bar */}
          <div className="space-y-4">
            <h5 className="text-white font-bold text-xs font-mono tracking-widest text-gray-500 uppercase">TOOLCHAIN DEPLOYMENT</h5>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((t, idx) => (
                <span key={idx} className="px-3 py-1 rounded bg-[#121215] border border-white/[0.04] text-xs font-light text-gray-400 font-mono">
                  {t}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Footer Area */}
        <div className="p-8 bg-[#0A0A0C] border-t border-white/[0.05] flex flex-col md:flex-row md:items-center justify-between gap-4 z-20">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
            <p className="text-slate-400 text-xs font-mono">Case verified under NDA. Intellectual Property of corresponding client.</p>
          </div>
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-white text-black hover:bg-amber-400 rounded-xl text-xs font-semibold transition-all cursor-pointer"
          >
            Acknowledge & Close
          </button>
        </div>

      </motion.div>
    </div>
  );
}
