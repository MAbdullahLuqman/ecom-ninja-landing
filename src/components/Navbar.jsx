'use client';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const navLinks = ['Home', 'About', 'Packages', 'Blog'];

  return (
    <>
      {/* 1. The Floating Pill Header (Always visible) */}
      <header className="fixed top-4 inset-x-4 md:inset-x-auto md:w-full md:max-w-7xl md:left-1/2 md:-translate-x-1/2 z-50">
        <nav className="bg-white border border-gray-200 rounded-[2rem] shadow-[0_4px_20px_rgba(0,0,0,0.08)] px-5 py-3 flex items-center justify-between w-full">
          
          {/* Logo Segment */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#111111] flex items-center justify-center text-white text-xs font-black">
              EN
            </div>
            <span className="text-lg font-extrabold tracking-tight text-[#111111]">
              E-Com Ninja
            </span>
          </div>

          {/* Desktop Links (Hidden on mobile) */}
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-gray-500">
            {navLinks.map((link) => (
              <a key={link} href="#" className="hover:text-[#111111] transition-colors">
                {link}
              </a>
            ))}
          </div>

          {/* Desktop CTA (Hidden on mobile) */}
          <button className="hidden md:block text-sm bg-[#111111] text-white font-bold py-2.5 px-6 rounded-full hover:scale-105 transition-transform">
            Contact Us
          </button>

          {/* Mobile Toggle Button */}
          <button
            className="md:hidden p-1 text-[#111111]"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </nav>
      </header>

      {/* 2. The Full-Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-white flex flex-col pt-32 px-6 pb-8 md:hidden"
          >
            {/* Massive Navigation Links */}
            <div className="flex flex-col space-y-6 flex-grow">
              {navLinks.map((item, index) => (
                <motion.a
                  key={item}
                  href="#"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="text-[12vw] font-black text-slate-400 hover:text-[#111111] transition-colors tracking-tighter leading-none"
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </motion.a>
              ))}
            </div>

            {/* Mobile Menu Footer */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-auto pt-8"
            >
              <hr className="border-gray-200 mb-6" />
              <p className="text-center text-gray-400 text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
                Ready to Dominate?
              </p>
              <button className="w-full bg-[#111111] text-white font-bold py-5 rounded-full text-sm tracking-widest uppercase shadow-xl active:scale-95 transition-transform">
                Contact Us
              </button>
            </motion.div>
            
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}