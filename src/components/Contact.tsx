import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, CheckCircle2, ChevronRight, Compass, Sparkles, Mail, Instagram, Facebook } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "Spatial computing (AR/VR)",
    budget: "$15K - $30K",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const categories = [
    "Spatial computing (AR/VR)",
    "Complex Web Dashboard",
    "Design System Hand-off",
    "General Principal Consulting",
  ];

  const budgets = [
    "<$10K", 
    "$10K - $25K", 
    "$25K - $50K", 
    "$50K+"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCategorySelect = (cat: string) => {
    setFormData((prev) => ({ ...prev, category: cat }));
  };

  const handleBudgetSelect = (b: string) => {
    setFormData((prev) => ({ ...prev, budget: b }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please enter values for Name, Email and Message.");
      return;
    }

    setLoading(true);

    // Simulate progress load
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 2000);
  };

  return (
    <section id="contact" className="py-24 bg-[#0E0E11] relative overflow-hidden">
      {/* Background radial colors */}
      <div className="absolute bottom-0 left-[20%] w-[50%] h-[50%] bg-gradient-to-t from-amber-600/10 to-transparent blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
          
          {/* Left Block: Communication Context & Social networks */}
          <div className="lg:col-span-5 flex flex-col justify-between text-left">
            <div>
              <p className="text-[10px] font-mono tracking-widest text-amber-400 uppercase mb-3">07 // SYSTEM INGESTION</p>
              <h3 className="text-3xl md:text-5xl font-sans font-black tracking-tight text-white mb-6">
                Start a Design <br />
                Co-Lab
              </h3>
              
              <p className="text-gray-400 font-light text-sm sm:text-base leading-relaxed max-w-sm mb-10">
                I am currently open to select principal consulting roles, zero-friction digital audits, and advanced interface contracts. Let's build a durable system.
              </p>

              {/* Status card */}
              <div className="p-6 rounded-2xl bg-white/[0.015] border border-white/[0.05] space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  <p className="text-white font-semibold text-xs uppercase tracking-wide">AVAILABILITY CALENDAR</p>
                </div>
                <p className="text-xs text-gray-500 font-mono">
                  Active Q2 slots: <span className="text-emerald-400">1 free contract available</span>. Booking Q3 frameworks currently.
                </p>
              </div>
            </div>

            {/* Anchor Social elements */}
            <div className="space-y-6 pt-8 border-t border-white/[0.05]">
              <h5 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">CONNECT THROUGH NETWORKS</h5>
              
              <div className="flex flex-wrap gap-4">
                <a
                  href={PERSONAL_INFO.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:bg-[#E1306C] text-gray-400 hover:text-white hover:scale-110 transition-all flex items-center justify-center cursor-pointer"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:bg-[#1877F2] text-gray-400 hover:text-white hover:scale-110 transition-all flex items-center justify-center cursor-pointer"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:bg-[#EA4335] text-gray-400 hover:text-white hover:scale-110 transition-all flex items-center justify-center cursor-pointer"
                  aria-label="Email Direct"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
              
              <p className="text-[10px] text-gray-500 font-mono">
                aria.vance@design.io // Secure Handoff keys
              </p>
            </div>
          </div>

          {/* Right Block: Glassmorphic interactive form */}
          <div className="lg:col-span-7">
            <div className="p-8 md:p-10 rounded-3xl bg-white/[0.015] border border-white/[0.04] backdrop-blur-md relative overflow-hidden flex flex-col justify-center min-h-[500px]">
              
              <AnimatePresence mode="wait">
                {!success ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6 text-left"
                  >
                    {/* Category selectors tags */}
                    <div className="space-y-3">
                      <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Project Spec Focus</label>
                      <div className="flex flex-wrap gap-2">
                        {categories.map((cat) => {
                          const isSel = formData.category === cat;
                          return (
                            <button
                              type="button"
                              key={cat}
                              onClick={() => handleCategorySelect(cat)}
                              className={`px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                                isSel
                                  ? "bg-amber-400 text-black font-semibold border-amber-400"
                                  : "bg-white/[0.02] text-gray-400 hover:text-white border border-white/[0.05] hover:bg-white/[0.05]"
                              }`}
                            >
                              {cat}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Numeric Budget selection tags */}
                    <div className="space-y-3">
                      <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Estimated Budget Cap</label>
                      <div className="flex flex-wrap gap-2">
                        {budgets.map((b) => {
                          const isSel = formData.budget === b;
                          return (
                            <button
                              type="button"
                              key={b}
                              onClick={() => handleBudgetSelect(b)}
                              className={`px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                                isSel
                                  ? "bg-amber-400 text-black font-semibold border-amber-400"
                                  : "bg-white/[0.02] text-gray-400 hover:text-white border border-white/[0.05] hover:bg-white/[0.05]"
                              }`}
                            >
                              {b}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Name & Corporate Email inputs */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="name-input" className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Your Name</label>
                        <input
                          id="name-input"
                          type="text"
                          name="name"
                          required
                          placeholder="Aventis Tesla"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-white/[0.02] hover:bg-white/[0.04] focus:bg-white/[0.06] border border-white/[0.06] focus:border-amber-400/40 rounded-xl text-white text-xs sm:text-sm transition-all focus:outline-none"
                        />
                      </div>
                      
                      <div className="space-y-1.5">
                        <label htmlFor="email-input" className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Business Email</label>
                        <input
                          id="email-input"
                          type="email"
                          name="email"
                          required
                          placeholder="partner@solaria.io"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-white/[0.02] hover:bg-white/[0.04] focus:bg-white/[0.06] border border-white/[0.06] focus:border-amber-400/40 rounded-xl text-white text-xs sm:text-sm transition-all focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Message Area */}
                    <div className="space-y-1.5">
                      <label htmlFor="message-input" className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">System Objectives / Goals</label>
                      <textarea
                        id="message-input"
                        name="message"
                        required
                        rows={4}
                        placeholder="Detail the target ecosystem, timing parameters, and major milestones..."
                        value={formData.message}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white/[0.02] hover:bg-white/[0.04] focus:bg-white/[0.06] border border-white/[0.06] focus:border-amber-400/40 rounded-xl text-white text-xs sm:text-sm transition-all focus:outline-none resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 bg-white text-black font-semibold text-sm rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group hover:bg-amber-400 shadow-xl shadow-white/5 cursor-pointer"
                    >
                      {loading ? (
                        <div className="flex items-center gap-2">
                          <span className="w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin" />
                          Indexing parameters...
                        </div>
                      ) : (
                        <>
                          Transmit Proposal Securely
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>

                  </motion.form>
                ) : (
                  <motion.div
                    key="success-card"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-emerald-400 animate-pulse" />
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="text-white font-black text-xl tracking-tight">Message Sent Successfully</h4>
                      <p className="text-gray-400 font-light text-xs sm:text-sm max-w-sm mx-auto leading-relaxed">
                        Thank you for reaching out! Arvin John C. Sison will review your message and respond within 24-48 hours.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] text-[10px] font-mono text-gray-500 text-left max-w-sm mx-auto">
                      <div className="text-white font-bold mb-1">RECORD DETAILS:</div>
                      <div>Subject: {formData.category}</div>
                      <div>Estimated Bud: {formData.budget}</div>
                      <div>Lead: {formData.name} ({formData.email})</div>
                    </div>

                    <button
                      onClick={() => {
                        setSuccess(false);
                        setFormData({
                          name: "",
                          email: "",
                          category: "Spatial computing (AR/VR)",
                          budget: "$15K - $30K",
                          message: "",
                        });
                      }}
                      className="px-6 py-2.5 bg-white/[0.03] hover:bg-white/[0.08] text-white border border-white/[0.08] rounded-xl text-xs font-semibold transition-all cursor-pointer"
                    >
                      Submit Another Query
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
