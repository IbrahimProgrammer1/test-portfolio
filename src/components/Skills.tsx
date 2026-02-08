"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { motion } from "framer-motion";
import { FaLaptopCode, FaPaintBrush, FaVideo, FaBrain } from "react-icons/fa";
import { cn } from "@/lib/utils";

const skills = [
  {
    icon: FaLaptopCode,
    color: "text-[#3CFF6B]", // Neon Green
    bg: "group-hover:bg-[#3CFF6B]/10",
    border: "group-hover:border-[#3CFF6B]/20",
    title: "Web Development",
    exp: "3+ Years",
    desc: "Building scalable, interactive web applications with Next.js, React, and TypeScript.",
  },
  {
    icon: FaPaintBrush,
    color: "text-[#00E5FF]", // Cyan
    bg: "group-hover:bg-[#00E5FF]/10",
    border: "group-hover:border-[#00E5FF]/20",
    title: "Graphic Design",
    exp: "5+ Years",
    desc: "Crafting distinct visual identities and intuitive UI/UX designs that communicate and convert.",
  },
  {
    icon: FaVideo,
    color: "text-[#D946EF]", // Purple
    bg: "group-hover:bg-[#D946EF]/10",
    border: "group-hover:border-[#D946EF]/20",
    title: "Video Editing",
    exp: "4+ Years",
    desc: "Producing cinematic narratives, high-end motion graphics, and engaging visual storytelling.",
  },
  {
    icon: FaBrain,
    color: "text-white",
    bg: "group-hover:bg-white/10",
    border: "group-hover:border-white/30",
    title: "Agentic AI",
    exp: "Current Focus",
    desc: "Architecting autonomous intelligent agents and LLM-powered systems for the future.",
    highlight: true,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 50 } },
};

export const Skills = () => {
  return (
    <section id="skills" className="py-32 px-4 md:px-8 max-w-7xl mx-auto relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-5xl pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-[#3CFF6B] opacity-[0.015] blur-[150px] rounded-full" />
        <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-[#00E5FF] opacity-[0.015] blur-[150px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-20 relative z-10"
      >
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 inline-flex items-end gap-2">
          <span className="text-white">Core</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-gray-400 to-gray-600 font-medium">Expertise</span>
          <div className="w-2 h-2 rounded-full bg-[#3CFF6B] mb-2 animate-pulse" />
        </h2>
        <p className="text-[#9CA3AF] max-w-lg mx-auto text-lg leading-relaxed">
          A multidisciplinary approach to building premium digital products.
        </p>
      </motion.div>

      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10"
      >
        {skills.map((skill, idx) => (
          <motion.div
            key={idx}
            variants={item}
            className={cn("h-full", skill.highlight && "lg:-mt-4")} // Slight stagger/lift for the highlight card
          >
            <GlassCard 
              className={cn(
                "h-full flex flex-col items-start p-8 rounded-3xl transition-all duration-500 group",
                "border-white/[0.05] bg-[#0B0F0E]/60 hover:bg-[#1a1f1e]/80", // Darker premium background
                skill.highlight ? "border-white/10 shadow-[0_0_40px_-10px_rgba(255,255,255,0.05)]" : "hover:border-white/10"
              )}
              hoverEffect={false} // We handle custom hover here
            >
              {/* Custom Hover Lift */}
              <motion.div 
                className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.03), transparent 40%)`
                }}
              />

              {/* Icon Capsule */}
              <div className={cn(
                "w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500",
                "bg-white/[0.03] border border-white/[0.05] shadow-inner",
                skill.bg, // Dynamic hover bg
                skill.border, // Dynamic hover border
                "group-hover:scale-110 group-hover:rotate-3"
              )}>
                <skill.icon className={cn("text-2xl transition-colors duration-300", skill.color)} />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold mb-3 text-[#EDEDED] group-hover:text-white transition-colors">
                {skill.title}
              </h3>

              {/* Experience Badge */}
              <div className={cn(
                "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide mb-6",
                skill.highlight 
                  ? "bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.3)]" 
                  : "bg-white/[0.05] text-[#9CA3AF] border border-white/[0.05] group-hover:border-white/10 group-hover:text-white transition-colors"
              )}>
                {skill.exp}
              </div>

              {/* Description */}
              <p className="text-[#9CA3AF] text-sm leading-7 group-hover:text-[#EDEDED]/80 transition-colors">
                {skill.desc}
              </p>

              {/* Highlight Glow Effect for AI Card */}
              {skill.highlight && (
                 <div className="absolute inset-0 border border-white/5 rounded-3xl animate-pulse opacity-20 pointer-events-none" />
              )}
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};
