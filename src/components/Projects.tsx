"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "AI Portfolio V2",
    category: "Next.js & AI",
    desc: "A futuristic portfolio featuring glassmorphism and AI integration.",
    tech: ["Next.js", "Tailwind", "Framer Motion"],
    highlight: true,
  },
  {
    title: "E-Commerce Pro",
    category: "Full Stack",
    desc: "Premium shopping experience with Stripe integration and CMS.",
    tech: ["React", "Node.js", "MongoDB"],
    highlight: false,
  },
  {
    title: "Crypto Dashboard",
    category: "Web App",
    desc: "Real-time cryptocurrency tracking dashboard with advanced charts.",
    tech: ["TypeScript", "Recharts", "API"],
    highlight: false,
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-24"
      >
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Selected <span className="text-[#3CFF6B]">Work</span>
        </h2>
        <p className="text-[#9CA3AF]">
          Recent projects showcasing code quality and design thinking.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
          >
            <GlassCard className="h-full flex flex-col group">
              <div className="aspect-[16/9] bg-[#0B0F0E] rounded-lg mb-8 flex items-center justify-center border border-white/[0.05] group-hover:border-[#3CFF6B]/20 transition-colors relative overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-tr from-[#3CFF6B]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                 <span className="text-[#9CA3AF] font-mono text-xs z-10">Preview Image</span>
              </div>
              
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#3CFF6B] bg-[#3CFF6B]/5 px-2 py-1 rounded-full border border-[#3CFF6B]/10">
                  {project.category}
                </span>
                <div className="flex gap-4">
                   <FaGithub className="text-[#9CA3AF] hover:text-white cursor-pointer transition-colors text-lg" />
                   <FaExternalLinkAlt className="text-[#9CA3AF] hover:text-white cursor-pointer transition-colors text-lg" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-3 text-[#EDEDED] group-hover:text-[#3CFF6B] transition-colors">
                {project.title}
              </h3>
              <p className="text-[#9CA3AF] text-sm mb-8 flex-grow leading-relaxed">
                {project.desc}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-white/[0.05]">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-[11px] text-[#9CA3AF]">
                    {t} {i !== project.tech.length - 1 && "•"}
                  </span>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
};