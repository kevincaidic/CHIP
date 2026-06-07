import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ArrowRight, Layers, Compass, BarChart, ChevronRight } from "lucide-react";
import { PROJECTS } from "../data";
import { Project } from "../types";
import ProjectDetailModal from "./ProjectDetailModal";

export default function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>("All");

  const categories = ["All", "Spatial Computing & AR OS", "Green Fintech Dashboard", "Smart Space Tablet Environment"];

  const filteredProjects = categoryFilter === "All"
    ? PROJECTS
    : PROJECTS.filter(p => p.category === categoryFilter);

  return (
    <section id="projects" className="py-24 bg-[#0E0E11] border-y border-white/[0.02] relative overflow-hidden">
      {/* Visual background atmospheric elements */}
      <div className="absolute top-[30%] left-[80%] w-[30%] h-[30%] bg-amber-500/[0.02] blur-[150px] rounded-full pointer-events-none animate-pulse" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="text-[10px] font-mono tracking-widest text-[#E2B870] uppercase mb-3">03 // SELECTED ARCHITECTURE</p>
            <h3 className="text-3xl md:text-5xl font-sans font-black tracking-tight text-white mb-2">
              Featured Case Studies
            </h3>
            <p className="text-gray-500 font-light text-xs sm:text-sm">Explore interactive product designs addressing spatial optics, finance complexity, and responsive habitats.</p>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap gap-2 p-1 bg-white/[0.015] border border-white/[0.03] rounded-xl self-start">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-[10px] sm:text-xs transition-all ${
                  categoryFilter === cat
                    ? "bg-amber-400 text-black font-semibold"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {cat === "All" ? "All Designs" : cat.split(" & ")[0].split(" Tablet ")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Big case-study horizontal/vertical stack */}
        <div className="space-y-20">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
                >
                  {/* Left Column: Visual graphic frame */}
                  <div className={`lg:col-span-6 w-full ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                    <div 
                      onClick={() => setSelectedProject(project)}
                      className="group relative cursor-pointer aspect-[16/9] bg-[#121215] rounded-[24px] overflow-hidden border border-white/[0.05] hover:border-amber-400/30 transition-all duration-500"
                    >
                      {/* Image Frame */}
                      <img
                        src={project.image}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 select-none group-hover:scale-105"
                      />
                      
                      {/* Overlay gradients to push text readable states */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-100 group-hover:opacity-80 transition-opacity" />
                      
                      {/* Hover action banner */}
                      <div className="absolute inset-0 bg-[#0A0A0C]/40 opacity-0 group-hover:opacity-100 backdrop-blur-sm transition-all duration-300 flex items-center justify-center">
                        <div className="px-6 py-3 rounded-full bg-white text-black font-bold text-xs flex items-center gap-2 shadow-xl hover:bg-amber-400 hover:scale-105 transition-all">
                          Inspect System Document
                          <ArrowUpRight className="w-4 h-4" />
                        </div>
                      </div>

                      {/* Client name upper card tag */}
                      <div className="absolute top-4 left-4 px-3 py-1.5 rounded-xl bg-black/60 border border-white/[0.1] text-[10px] font-mono text-gray-400">
                        Client: {project.client}
                      </div>

                      {/* Shipped year upper tag */}
                      <div className="absolute top-4 right-4 px-3 py-1.5 rounded-xl bg-black/60 border border-white/[0.1] text-[10px] font-mono text-amber-400">
                        {project.year}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Case study content narrative */}
                  <div className={`lg:col-span-6 flex flex-col gap-6 text-left ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                    <div>
                      <p className="text-xs font-mono text-amber-400 font-semibold mb-2">{project.category}</p>
                      <h4 className="text-2xl sm:text-3.5xl font-sans font-black tracking-tight text-white mb-4">
                        {project.title}
                      </h4>
                      <p className="text-gray-400 font-light text-sm sm:text-base leading-relaxed">
                        {project.overview}
                      </p>
                    </div>

                    {/* Key Metrics grid preview */}
                    <div className="grid grid-cols-2 gap-4">
                      {project.outcomes.slice(0, 2).map((outcome, oIdx) => (
                        <div key={oIdx} className="p-4 bg-white/[0.015] border border-white/[0.04] rounded-xl">
                          <div className="text-2xl font-bold text-white tracking-tight">{outcome.metric}</div>
                          <div className="text-[10px] font-mono uppercase text-gray-500 mt-1">{outcome.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Action Button Set */}
                    <div className="pt-4 border-t border-white/[0.05] flex items-center gap-6">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="px-6 py-3 bg-white/[0.02] hover:bg-white/[0.08] text-white border border-white/[0.08] hover:border-white/[0.15] hover:scale-[1.02] text-xs font-semibold rounded-xl transition-all flex items-center gap-2 group cursor-pointer"
                      >
                        Launch Interactive Case Study
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>

                      <div className="text-[10px] font-mono text-gray-500 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5" /> {project.tools.length} Technologies
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>

      {/* Slide portal details container */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
