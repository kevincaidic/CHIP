import { motion } from "motion/react";
import { Compass, Users, Heart, Layers, HardDrive, Cpu, Compass as CompassIcon } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function About() {
  const coreValues = [
    {
      icon: <Compass className="w-5 h-5 text-amber-400" />,
      title: "Atmospheric & Spatial Ergonomics",
      description: "My layouts respect real-world optics. In spatial systems, we avoid flat bounding boxes in favor of atmospheric contrast dimming and comfortable horizontal eye-sweeps."
    },
    {
      icon: <Layers className="w-5 h-5 text-rose-400" />,
      title: "Living Component Architecture",
      description: "Static mockups represent a failure of interaction design. I build modular systems with exact kinetic physics formulas, fluid sizing, and deep developer mapping."
    },
    {
      icon: <Users className="w-5 h-5 text-indigo-400" />,
      title: "Empathetic Human Ethnography",
      description: "Advanced interfaces are worthless if they confuse people. I run direct laboratory trials to test mental models, cognitive exhaustion rates, and muscle fatigue."
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#0E0E11] border-y border-white/[0.02] relative overflow-hidden">
      <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-amber-500/[0.03] blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="mb-16">
          <p className="text-[10px] font-mono tracking-widest text-amber-400 uppercase mb-3">01 // DESIGN PHILOSOPHY</p>
          <h3 className="text-3xl md:text-5xl font-sans font-black tracking-tight text-white">
            Human-Centered Systems
          </h3>
        </div>

        {/* Narrative & Bento Grid Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Left Block: Deep Narrative story */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h4 className="text-xl md:text-2xl font-medium text-white tracking-tight leading-relaxed">
              Design is a science of layout choreography and sensory optimization.
            </h4>
            <p className="text-gray-400 font-light text-sm md:text-base leading-relaxed">
              {PERSONAL_INFO.bio}
            </p>
            <p className="text-gray-400 font-light text-sm md:text-base leading-relaxed">
              My philosophy rejects decorative noise. Every pixel, custom drop-shadow blur value, and animation spring constant must have a clear physical or cognitive purpose. By working directly with front-end code bases, I close the bridge between design and engineering.
            </p>

            {/* Micro Stats Card */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex gap-8 mt-4">
              <div>
                <div className="text-3xl font-bold text-white tracking-tight">8+</div>
                <div className="text-[10px] font-mono uppercase text-gray-500 mt-1">Years Shipped</div>
              </div>
              <div className="w-[1px] bg-white/[0.05]" />
              <div>
                <div className="text-3xl font-bold text-white tracking-tight">100%</div>
                <div className="text-[10px] font-mono uppercase text-gray-500 mt-1">Valid Hand-offs</div>
              </div>
              <div className="w-[1px] bg-white/[0.05]" />
              <div>
                <div className="text-3xl font-bold text-white tracking-tight">Figma</div>
                <div className="text-[10px] font-mono uppercase text-gray-500 mt-1">Master Class</div>
              </div>
            </div>
          </div>

          {/* Right Block: Core Values Bento Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {coreValues.map((value, idx) => (
              <div 
                key={idx}
                className={`p-8 rounded-3xl bg-white/[0.015] border border-white/[0.04] hover:bg-white/[0.03] hover:border-white/[0.08] transition-all duration-300 group ${
                  idx === 2 ? "md:col-span-2" : ""
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h5 className="text-white font-semibold text-base mb-3 group-hover:text-amber-300 transition-colors">
                  {value.title}
                </h5>
                <p className="text-gray-400 font-light text-xs sm:text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
