import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#09090b] text-white pt-16 sm:pt-20 pb-8 sm:pb-12 px-6 sm:px-8 lg:px-12 overflow-hidden border-t border-white/10">
      <div className="w-full max-w-7xl mx-auto">
        {/* Top row matching Figma */}
        <div className="flex items-center justify-between pb-10 sm:pb-16 border-b border-white/10">
          <div className="flex flex-col">
            <span className="text-sm sm:text-base md:text-lg font-medium text-neutral-300">
              engineering backends, robotics &amp; systems
            </span>
            <span className="text-xs font-mono text-neutral-500 mt-1">
              induru.dev • University of Moratuwa
            </span>
          </div>

          {/* Scroll to Top Circle Button */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, backgroundColor: '#ffffff', color: '#09090b' }}
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white transition-all duration-300 cursor-pointer"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6" />
          </motion.button>
        </div>

        {/* Massive Typographic Banner across the bottom */}
        <div className="pt-8 sm:pt-12 text-center overflow-hidden">
          <h1 className="text-[14vw] sm:text-[13vw] md:text-[12.5vw] font-black tracking-tighter leading-none select-none text-white hover:text-[#3b66ff] transition-colors duration-500 whitespace-nowrap">
            {portfolioData.profile.lastName.toUpperCase()}
          </h1>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 font-mono gap-4">
          <p>© {new Date().getFullYear()} Induru Adeesha. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span>Built with React, Vite &amp; Tailwind</span>
            <span>•</span>
            <span className="text-neutral-400">Deployed to Cloudflare Pages</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

