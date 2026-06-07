import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, Eye, ShieldCheck, CheckCircle2, ChevronRight, X, ExternalLink } from "lucide-react";
import { CERTIFICATES } from "../data";
import { Certificate } from "../types";

export default function Certificates() {
  const [activeCert, setActiveCert] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="py-24 bg-[#0E0E11] border-y border-white/[0.02] relative overflow-hidden">
      <div className="absolute top-[30%] left-[-10%] w-[35%] h-[35%] bg-indigo-500/[0.02] blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section title */}
        <div className="mb-16">
          <p className="text-[10px] font-mono tracking-widest text-[#E2B870] uppercase mb-3">05 // VERIFIED CREDENTIALS</p>
          <h3 className="text-3xl md:text-5xl font-sans font-black tracking-tight text-white mb-2">
            Professional Certifications
          </h3>
          <p className="text-gray-500 font-light text-xs sm:text-sm">Verified certifications demonstrating physical ergonomics modeling, sensory systems design, and UX systems analysis.</p>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATES.map((cert) => (
            <div
              key={cert.id}
              className="p-6 rounded-3xl bg-[#121215]/60 hover:bg-[#121215]/90 border border-white/[0.04] hover:border-amber-400/30 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden text-left"
            >
              {/* Blur accent glow behind */}
              <div className={`absolute -right-12 -top-12 w-24 h-24 bg-gradient-to-br ${cert.colorClass} blur-xl opacity-30 group-hover:opacity-60 transition-opacity`} />

              <div>
                {/* Logo line */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/[0.05] flex items-center justify-center">
                    <Award className="w-5 h-5 text-amber-400 group-hover:rotate-12 transition-transform" />
                  </div>
                  <span className="text-[9px] font-mono rounded bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 text-emerald-400 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> SECURED
                  </span>
                </div>

                {/* Certificate Image */}
                {cert.image && (
                  <div className="mb-4 rounded-xl overflow-hidden border border-white/[0.06]">
                    <img 
                      src={cert.image} 
                      alt={cert.title}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                )}

                <h4 className="text-white font-bold text-sm sm:text-base leading-snug mb-2 group-hover:text-amber-300 transition-colors">
                  {cert.title}
                </h4>
                
                <p className="text-xs text-slate-400 mb-1">{cert.issuer}</p>
                <p className="text-[10px] font-mono text-gray-500">{cert.issueDate}</p>
              </div>

              {/* Action layout */}
              <div className="mt-8 pt-4 border-t border-white/[0.04] flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-mono text-gray-500 uppercase">Verification ID</p>
                  <p className="text-[10px] font-mono text-gray-400 mt-0.5">{cert.verificationBadge}</p>
                </div>
                <button
                  onClick={() => setActiveCert(cert)}
                  className="px-3.5 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white text-gray-400 hover:text-black transition-all text-xs font-medium flex items-center gap-1.5 cursor-pointer border border-white/[0.05]"
                >
                  Verify
                  <Eye className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox / High tech validation screen */}
      <AnimatePresence>
        {activeCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            {/* Background screen */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCert(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />

            {/* Credential Card Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-lg bg-[#121215] border border-white/[0.08] rounded-3xl overflow-hidden shadow-2xl p-8 z-15 text-left"
            >
              {/* Close button */}
              <button
                onClick={() => setActiveCert(null)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/5 text-gray-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close certificate detail"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex items-center justify-center">
                    <Award className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block">AUTHENTIFIED SECURE CREDENTIAL</span>
                    <h4 className="text-white font-black text-lg sm:text-xl leading-tight">License Agreement</h4>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#0A0A0C] border border-white/[0.04] space-y-4">
                  {/* Certificate Image in Modal */}
                  {activeCert.image && (
                    <div className="mb-4 rounded-xl overflow-hidden border border-white/[0.06]">
                      <img 
                        src={activeCert.image} 
                        alt={activeCert.title}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  )}
                  
                  <div>
                    <h5 className="text-[9px] font-mono text-gray-500 uppercase">CREDENTIAL SUBJECT</h5>
                    <h4 className="text-white text-base font-bold mt-0.5">Arvin John C. Sison</h4>
                  </div>
                  <div>
                    <h5 className="text-[9px] font-mono text-gray-500 uppercase">ISSUING ORGANISATION</h5>
                    <h4 className="text-amber-200 text-sm font-semibold mt-0.5">{activeCert.issuer}</h4>
                  </div>
                  <div>
                    <h5 className="text-[9px] font-mono text-gray-500 uppercase">CREDENTIAL TITLE</h5>
                    <h4 className="text-white text-sm font-semibold mt-0.5">{activeCert.title}</h4>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h5 className="text-[9px] font-mono text-gray-500 uppercase">ISSUE DATE</h5>
                      <h4 className="text-white text-xs font-semibold mt-0.5">{activeCert.issueDate}</h4>
                    </div>
                    <div>
                      <h5 className="text-[9px] font-mono text-gray-500 uppercase">STATUS</h5>
                      <h4 className="text-emerald-400 text-xs font-semibold mt-0.5 flex items-center gap-1">
                        Active / Verified <CheckCircle2 className="w-3.5 h-3.5" />
                      </h4>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 justify-between pt-4 border-t border-white/[0.05]">
                  <div className="text-left">
                    <p className="text-[9px] font-mono text-gray-500">CREDENTIAL ID</p>
                    <p className="text-xs font-mono text-gray-300">{activeCert.credentialId}</p>
                  </div>
                  <a
                    href={activeCert.link}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto px-5 py-2.5 bg-white text-black hover:bg-amber-400 rounded-xl text-xs font-semibold transition-all inline-flex items-center justify-center gap-1.5"
                  >
                    Verify on Authority Server
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
