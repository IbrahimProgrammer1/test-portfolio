"use client";

import { motion } from "framer-motion";
import { FaPython, FaReact, FaJs } from "react-icons/fa";
import { SiNextdotjs } from "react-icons/si";
import Link from "next/link";

const orbitTransition = {
  duration: 20,
  repeat: Infinity,
  ease: "linear" as const,
};

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Premium Background Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[rgba(60,255,107,0.03)] blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-[rgba(0,229,255,0.02)] blur-[100px] rounded-full pointer-events-none" />

      {/* Orbital Icons (Subtle & Intentional) */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={orbitTransition}
        className="absolute w-[600px] h-[600px] border border-white/[0.03] rounded-full flex items-center justify-center pointer-events-none"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-[#0B0F0E] p-2 rounded-full border border-white/10">
          <FaReact className="text-[#00E5FF] text-xl opacity-60" />
        </div>
      </motion.div>
      
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ ...orbitTransition, duration: 25 }}
        className="absolute w-[450px] h-[450px] border border-white/[0.03] rounded-full flex items-center justify-center pointer-events-none"
      >
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-[#0B0F0E] p-2 rounded-full border border-white/10">
          <SiNextdotjs className="text-white text-xl opacity-60" />
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8">
            <span className="w-2 h-2 rounded-full bg-[#3CFF6B] animate-pulse shadow-[0_0_8px_#3CFF6B]" />
            <span className="text-xs font-medium text-[#9CA3AF] tracking-wide uppercase">Open for Work</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-[1.1]">
            Building <span className="text-white relative inline-block">
              Modern
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-[#3CFF6B] opacity-40" viewBox="0 0 100 10" preserveAspectRatio="none">
                 <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
            </span>
            <br />
            <span className="text-[#9CA3AF]">Web Experiences.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-[#9CA3AF] font-normal mb-10 leading-relaxed max-w-2xl mx-auto">
            Frontend Developer · Designer · Video Editor
            <br />
            Currently mastering <span className="text-[#EDEDED] font-medium border-b border-[#3CFF6B]/30 pb-0.5">Agentic AI Systems</span>.
          </p>
          
          <div className="flex flex-wrap gap-5 justify-center mt-4">
            <Link href="#projects">
               <button className="px-8 py-4 bg-[#3CFF6B] text-[#0B0F0E] font-bold text-sm tracking-wide rounded-full hover:bg-[#32d45b] hover:shadow-[0_4px_20px_rgba(60,255,107,0.3)] hover:-translate-y-1 transition-all duration-300">
                 View Recent Work
               </button>
            </Link>
            <Link href="#contact">
              <button className="px-8 py-4 bg-transparent border border-white/10 text-[#EDEDED] font-medium text-sm tracking-wide rounded-full hover:bg-white/5 hover:border-white/20 transition-all duration-300">
                 Contact Me
               </button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border border-white/20 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};