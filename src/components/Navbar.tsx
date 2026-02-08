"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const links = [
  { name: "Home", href: "#home" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
      className={cn(
        "fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500",
        scrolled ? "w-[90%] max-w-xl" : "w-[95%] max-w-2xl"
      )}
    >
      <div className="bg-[rgba(11,15,14,0.7)] backdrop-blur-xl border border-[rgba(255,255,255,0.08)] rounded-full px-6 py-4 flex items-center justify-between shadow-2xl ring-1 ring-white/5">
        <Link href="/" className="text-xl font-bold tracking-tight text-white group">
          Ibrahim
          <span className="text-[#3CFF6B] group-hover:text-[#00E5FF] transition-colors duration-300">.</span>
        </Link>

        <ul className="flex items-center gap-1 sm:gap-6">
          {links.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                onClick={() => setActive(link.name)}
                className={cn(
                  "relative px-3 py-1.5 text-sm font-medium transition-colors hover:text-white",
                  active === link.name ? "text-white" : "text-[#9CA3AF]"
                )}
              >
                {link.name}
                {active === link.name && (
                  <motion.div
                    layoutId="active-nav"
                    className="absolute inset-x-0 -bottom-1 h-[2px] bg-[#3CFF6B] shadow-[0_0_8px_#3CFF6B]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
};