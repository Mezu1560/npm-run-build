"use client";
import "./globals.css";
import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [init, setInit] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => { await loadSlim(engine); }).then(() => setInit(true));
  }, []);

  // Блокируем скролл и "тряску" при открытом меню
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "unset";
      document.body.style.touchAction = "auto";
    }
  }, [isMenuOpen]);

  const navLinks = [
    { name: "Main", href: "/" },
    { name: "Information", href: "/about" },
    { name: "Specialization", href: "/services" },
  ];

  return (
    <html lang="en" className="bg-black scroll-smooth overflow-x-hidden">
      <body className="text-white antialiased font-sans bg-black overflow-x-hidden w-full m-0 p-0">
        
        {/* ФОН (z-0) */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          {init && (
            <Particles
              id="tsparticles"
              options={{
                fpsLimit: 60,
                interactivity: {
                  events: {
                    onHover: { enable: true, mode: "grab" },
                    onClick: { enable: true, mode: "push" },
                  },
                  modes: {
                    grab: { distance: 200, links: { opacity: 0.5 } },
                    push: { quantity: 4 },
                  },
                },
                particles: {
                  color: { value: "#fff" },
                  links: { enable: true, distance: 150, opacity: 0.15 },
                  move: { enable: true, speed: 0.8 },
                  number: { value: 40 },
                  size: { value: 1 },
                },
              }}
            />
          )}
        </div>
        
        {/* НАВИГАЦИЯ (z-[100]) */}
        <nav className="fixed top-0 left-0 w-full z-[100] bg-black/90 backdrop-blur-md border-b border-white/10 h-20">
          <div className="max-w-7xl mx-auto h-full flex justify-between items-center px-6">
            <Link href="/" className="text-xl font-black uppercase tracking-tighter" onClick={() => setIsMenuOpen(false)}>
              Auraic
            </Link>
            
            {/* Desktop */}
            <div className="hidden md:flex gap-8 text-[10px] uppercase tracking-widest font-bold">
              {navLinks.slice(1).map((link) => (
                <Link key={link.href} href={link.href} className="hover:text-blue-500 transition">{link.name}</Link>
              ))}
              <a href="https://discord.gg/dR6SAMJC" target="_blank" className="text-blue-500 underline underline-offset-4 font-black">Discord</a>
            </div>

            {/* Бургер кнопка */}
            <button className="md:hidden p-2 relative z-[110]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* МОБИЛЬНОЕ МЕНЮ (z-[95]) */}
        <div className={`fixed inset-0 z-[95] w-full h-full bg-black/95 backdrop-blur-3xl transition-transform duration-500 ease-in-out ${isMenuOpen ? "translate-y-0" : "-translate-y-full"}`}>
          <div className="h-full w-full flex flex-col items-center justify-center gap-10">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-black uppercase tracking-[0.2em] text-white active:text-blue-500"
              >
                {link.name}
              </Link>
            ))}
            <div className="w-10 h-px bg-white/20 my-2"></div>
            <a href="https://discord.gg/dR6SAMJC" target="_blank" className="text-2xl font-black uppercase text-blue-500 tracking-widest">Discord</a>
          </div>
        </div>

        {/* ОСНОВНОЙ КОНТЕНТ (z-10) */}
        <main className="relative z-10 w-full pt-20 overflow-x-hidden min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}