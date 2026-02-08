"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";

export const Contact = () => {
  return (
    <section id="contact" className="py-32 px-4 max-w-3xl mx-auto text-center relative">
       <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[#3CFF6B] opacity-[0.03] blur-[120px] rounded-full pointer-events-none" />
       
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <GlassCard className="p-12 md:p-20 relative overflow-hidden text-center">
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            Let's <span className="text-[#3CFF6B]">Collaborate</span>
          </h2>
          <p className="text-[#9CA3AF] mb-12 text-lg max-w-xl mx-auto leading-relaxed">
            Ready to bring your vision to life? Whether it's a high-end website, a stunning design, or an intelligent AI agent.
          </p>
          
          <div className="flex justify-center gap-8 mb-16">
            {[FaGithub, FaLinkedin, FaTwitter, FaEnvelope].map((Icon, idx) => (
              <motion.a
                key={idx}
                href="#"
                whileHover={{ y: -3, color: "#3CFF6B" }}
                className="text-2xl text-[#9CA3AF] hover:text-white transition-all"
              >
                <Icon />
              </motion.a>
            ))}
          </div>
          
          <a href="mailto:contact@ibrahim.dev" className="inline-block px-10 py-4 bg-[#EDEDED] text-[#0B0F0E] font-bold text-sm tracking-wide rounded-full hover:bg-white hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:-translate-y-1 transition-all duration-300">
            Start a Project
          </a>
        </GlassCard>
      </motion.div>
    </section>
  );
};