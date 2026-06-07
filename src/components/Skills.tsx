import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Settings, Sparkles, Code2, ShieldAlert } from "lucide-react";
import { SKILL_CATEGORIES } from "../data";

export default function Skills() {
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const [selectedSkillName, setSelectedSkillName] = useState<string | null>(null);

  const activeCategory = SKILL_CATEGORIES[activeCategoryIdx];

  const handleSkillSelect = (name: string) => {
    setSelectedSkillName(name === selectedSkillName ? null : name);
  };

  return (
    <section id="skills" className="py-24 bg-[#0A0A0C] relative overflow-hidden">
      <div className="absolute top-[40%] left-[-10%] w-[35%] h-[35%] bg-rose-500/[0.02] blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/[0.03] blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="text-[10px] font-mono tracking-widest text-rose-400 uppercase mb-3">02 // TECHNICAL DEPLOYMENTS</p>
            <h3 className="text-3xl md:text-5xl font-sans font-black tracking-tight text-white">
              Skillsets & Toolchains
            </h3>
          </div>

          {/* Tab Selector Buttons */}
          <div className="flex flex-wrap gap-2 p-1 bg-white/[0.02] border border-white/[0.05] rounded-xl backdrop-blur-sm self-start">
            {SKILL_CATEGORIES.map((cat, idx) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategoryIdx(idx);
                  setSelectedSkillName(null);
                }}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-300 ${
                  activeCategoryIdx === idx
                    ? "bg-white text-black font-semibold shadow-md"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {cat.categoryName}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Skills Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Skill List Column */}
          <div className="lg:col-span-8 overflow-hidden min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategoryIdx}
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.05,
                    },
                  },
                  exit: {
                    opacity: 0,
                    transition: {
                      duration: 0.15,
                    },
                  },
                }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {activeCategory.items.map((skill) => {
                  const isSelected = selectedSkillName === skill.name;
                  return (
                    <motion.div
                      key={skill.name}
                      layoutId={`skill-${skill.name}`}
                      variants={{
                        hidden: { opacity: 0, y: 15 },
                        visible: { opacity: 1, y: 0 },
                        exit: { opacity: 0, y: -15 },
                      }}
                      transition={{ duration: 0.25 }}
                      onClick={() => handleSkillSelect(skill.name)}
                      className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer text-left flex flex-col justify-between ${
                        isSelected
                          ? "bg-white/[0.04] border-amber-400/40 shadow-lg shadow-amber-400/5"
                          : "bg-white/[0.01] border-white/[0.04] hover:border-white/[0.1] hover:bg-white/[0.02]"
                      }`}
                    >
                      <div>
                        {/* Title & Level Indicator */}
                        <div className="flex items-center justify-between gap-4 mb-4">
                          <h4 className="text-white font-semibold text-sm sm:text-base group-hover:text-amber-300 transition-colors">
                            {skill.name}
                          </h4>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono text-gray-400 font-bold">{skill.level}%</span>
                            <div className="w-12 h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${skill.level}%` }}
                                transition={{ duration: 1, delay: 0.1 }}
                                className="h-full bg-gradient-to-r from-amber-400 to-rose-400"
                              />
                            </div>
                          </div>
                        </div>

                        <p className="text-gray-400 font-light text-xs sm:text-sm leading-relaxed line-clamp-2">
                          {skill.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-4 border-t border-white/[0.03] flex items-center justify-between">
                        <span className="text-[10px] font-mono text-gray-500 uppercase">Click to inspect focus</span>
                        <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? "bg-amber-400" : "bg-white/10"}`} />
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Detailed Sidebar Inspection Container */}
          <div className="lg:col-span-4 h-full">
            <div className="p-8 rounded-3xl bg-white/[0.015] border border-white/[0.04] backdrop-blur-md min-h-[300px] flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/[0.01] blur-xl pointer-events-none" />
              
              <AnimatePresence mode="wait">
                {selectedSkillName ? (
                  <motion.div
                    key={selectedSkillName}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex flex-col gap-6"
                  >
                    <div>
                      <p className="text-[10px] font-mono text-amber-400 uppercase tracking-widest mb-1">DETAILED SPECIALTY CORE</p>
                      <h4 className="text-white font-black text-xl tracking-tight">
                        {selectedSkillName}
                      </h4>
                    </div>

                    <div>
                      <h5 className="text-xs font-mono text-gray-400 uppercase mb-2">Expertise description</h5>
                      <p className="text-gray-300 font-light text-sm leading-relaxed">
                        {activeCategory.items.find(s => s.name === selectedSkillName)?.description}
                      </p>
                    </div>

                    <div className="bg-white/[0.02] border border-white/[0.05] p-4 rounded-xl">
                      <div className="flex gap-2 items-center mb-3 text-white font-medium text-xs">
                        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                        Aria's Focus Area
                      </div>
                      <ul className="text-xs text-gray-400 space-y-2 font-mono">
                        <li className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" /> Pixel perfect token structures
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" /> Optimized cognitive load balancing
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" /> Multi-viewport responsive standards
                        </li>
                      </ul>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex items-center justify-center mb-4">
                      <Settings className="w-5 h-5 text-gray-500 animate-spin" style={{ animationDuration: '10s' }} />
                    </div>
                    <h4 className="text-white font-medium text-sm mb-1">Select any specialty card</h4>
                    <p className="text-gray-500 text-xs font-light max-w-[200px]">
                      Click on individual expertise metrics to inspect core design philosophies, tools, and handoff guidelines.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="pt-8 border-t border-white/[0.03] mt-8 text-left">
                <div className="flex items-center gap-2 text-xs text-gray-500 font-mono">
                  <Code2 className="w-3.5 h-3.5" /> Hand-off style: React/TS & Tailwind ready
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
