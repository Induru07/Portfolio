import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface HeroProps {
  onScrollToProjects: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onScrollToProjects }) => {
  return (
    <section
      id="hero"
      className="relative min-h-[85vh] sm:min-h-[90vh] md:min-h-[94vh] flex flex-col items-center justify-end overflow-hidden px-4 sm:px-6 pt-6 pb-2"
    >
      {/* ======================================================== */}
      {/* LAYER 1: Background Solid Typography (Behind Portrait) */}
      {/* ======================================================== */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none z-0 pb-12 sm:pb-16 md:pb-24 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="whitespace-nowrap text-center w-full px-2"
        >
          <span className="block text-[15vw] sm:text-[14vw] md:text-[12.5vw] font-black tracking-tighter text-neutral-300/80 uppercase leading-[0.88] select-none">
            Developer &amp;
          </span>
          <span className="block text-[14vw] sm:text-[13vw] md:text-[11.5vw] font-black tracking-tighter text-neutral-300/60 uppercase leading-[0.88] select-none">
            Engineer
          </span>
        </motion.div>
      </div>

      {/* Floating Explore Indicator (Top Right) */}
      <div className="absolute right-6 sm:right-12 md:right-20 lg:right-28 top-8 sm:top-12 z-30">
        <motion.button
          onClick={onScrollToProjects}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-neutral-300/90 bg-white/90 backdrop-blur-md shadow-md flex items-center justify-center group cursor-pointer transition-all hover:border-neutral-900 hover:shadow-lg"
          aria-label="Scroll to explore projects"
        >
          <ArrowDown className="w-5 h-5 text-neutral-800 transition-transform duration-300 group-hover:translate-y-1" />
          <span className="sr-only">Explore Projects</span>
        </motion.button>
      </div>

      {/* Status Pill Badge (Top Left) */}
      <div className="absolute left-6 sm:left-12 md:left-20 lg:left-28 top-8 sm:top-12 z-30 hidden sm:block">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-neutral-200/90 text-xs font-mono text-neutral-700 shadow-sm flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>CSE @ University of Moratuwa</span>
        </motion.div>
      </div>

      {/* ======================================================== */}
      {/* LAYER 2: Central Portrait (Large & Prominent)             */}
      {/* ======================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-2xl sm:max-w-3xl md:max-w-4xl lg:max-w-5xl mx-auto flex flex-col items-center justify-end"
      >
        <div className="relative group w-full flex justify-center">
          {/* Portrait Container with bottom fade & soft vignette */}
          <div className="relative w-full h-[62vh] sm:h-[72vh] md:h-[80vh] lg:h-[84vh] max-h-[850px] hero-fade-bottom overflow-hidden flex items-end justify-center">
            <img
              src="/induru-potrait.jpeg"
              alt={portfolioData.profile.name}
              className="w-full h-full object-cover object-[50%_22%] sm:object-[50%_20%] grayscale contrast-105 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.02]"
              loading="eager"
              fetchPriority="high"
            />

            {/* Seamless Gradient Overlays merging image with background */}
            <div className="absolute inset-x-0 bottom-0 h-40 sm:h-52 bg-gradient-to-t from-[#f8f9fa] via-[#f8f9fa]/70 to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#f8f9fa]/40 to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#f8f9fa]/40 to-transparent pointer-events-none" />
          </div>
        </div>
      </motion.div>

      {/* ======================================================== */}
      {/* LAYER 3: Foreground Stroke Typography (Overlay Effect)    */}
      {/* ======================================================== */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none z-20 pb-12 sm:pb-16 md:pb-24 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="whitespace-nowrap text-center w-full px-2"
        >
          <span className="block text-[15vw] sm:text-[14vw] md:text-[12.5vw] font-black tracking-tighter hero-text-stroke uppercase leading-[0.88] select-none">
            Developer &amp;
          </span>
          <span className="block text-[14vw] sm:text-[13vw] md:text-[11.5vw] font-black tracking-tighter hero-text-stroke uppercase leading-[0.88] select-none">
            Engineer
          </span>
        </motion.div>
      </div>

      {/* Floating Discipline Badge (Bottom Center subtle indicator) */}
      <div className="relative z-20 mb-3 sm:mb-4 flex items-center justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-neutral-200/90 shadow-sm text-xs font-mono text-neutral-800"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#3b66ff]" />
          <span>Full-Stack Architecture • Autonomous Robotics</span>
        </motion.div>
      </div>
    </section>
  );
};
