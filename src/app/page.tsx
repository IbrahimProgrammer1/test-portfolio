import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative min-h-screen selection:bg-[#3CFF6B] selection:text-[#0B0F0E]">
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Contact />
      
      <footer className="py-12 text-center text-[#9CA3AF] text-xs border-t border-white/[0.05] bg-[#0B0F0E]">
        <p>&copy; {new Date().getFullYear()} Ibrahim. All rights reserved.</p>
        <p className="mt-2 opacity-50">Designed & Built with Next.js 16, Tailwind & Motion</p>
      </footer>
    </main>
  );
}
