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
      className="relative min-h-[82vh] sm:min-h-[88vh] md:min-h-[92vh] flex flex-col items-center justify-end overflow-hidden px-4 sm:px-6 pt-4 pb-0"
    >
      {/* ======================================================== */}
      {/* LAYER 1: Background Solid White Typography Behind Photo  */}
      {/* ======================================================== */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none z-0 pb-16 sm:pb-20 md:pb-28 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="whitespace-nowrap text-center w-full px-2"
        >
          <span className="block text-[15vw] sm:text-[14vw] md:text-[12.8vw] font-black tracking-tighter text-white uppercase leading-[0.88] select-none drop-shadow-md">
            Developer &amp;
          </span>
          <span className="block text-[14vw] sm:text-[13vw] md:text-[11.8vw] font-black tracking-tighter text-white/95 uppercase leading-[0.88] select-none drop-shadow-md">
            Engineer
          </span>
        </motion.div>
      </div>

      {/* Floating Explore Indicator (Top Right) */}
      <div className="absolute right-6 sm:right-12 md:right-20 lg:right-28 top-6 sm:top-10 z-30">
        <motion.button
          onClick={onScrollToProjects}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-13 h-13 sm:w-16 sm:h-16 rounded-full border border-white/30 bg-white/15 backdrop-blur-md shadow-lg flex items-center justify-center group cursor-pointer transition-all hover:bg-white hover:border-white hover:text-neutral-900 text-white"
          aria-label="Scroll to explore projects"
        >
          <ArrowDown className="w-5 h-5 transition-transform duration-300 group-hover:translate-y-1 group-hover:text-neutral-900" />
          <span className="sr-only">Explore Projects</span>
        </motion.button>
      </div>

      {/* Status Pill Badge (Top Left) */}
      <div className="absolute left-6 sm:left-12 md:left-20 lg:left-28 top-6 sm:top-10 z-30 hidden sm:block">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-mono text-white/90 shadow-sm flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>CSE @ University of Moratuwa</span>
        </motion.div>
      </div>

      {/* ======================================================== */}
      {/* LAYER 2: Central Portrait (Seamless Studio Gray Blend)    */}
      {/* ======================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-2xl sm:max-w-3xl md:max-w-4xl lg:max-w-5xl mx-auto flex flex-col items-center justify-end"
      >
        <div className="relative group w-full flex justify-center">
          {/* Portrait Container with feathered vignette mask */}
          <div className="relative w-full h-[64vh] sm:h-[72vh] md:h-[80vh] lg:h-[84vh] max-h-[880px] hero-vignette-blend overflow-hidden flex items-end justify-center">
            <img
              src="/induru-potrait.jpeg"
              alt={portfolioData.profile.name}
              className="w-full h-full object-cover object-[50%_20%] sm:object-[50%_18%] grayscale contrast-105 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.01]"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </motion.div>

      {/* ======================================================== */}
      {/* LAYER 3: Foreground Stroke Typography (Overlay Effect)    */}
      {/* ======================================================== */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none z-20 pb-16 sm:pb-20 md:pb-28 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="whitespace-nowrap text-center w-full px-2"
        >
          <span className="block text-[15vw] sm:text-[14vw] md:text-[12.8vw] font-black tracking-tighter hero-text-stroke-white uppercase leading-[0.88] select-none">
            Developer &amp;
          </span>
          <span className="block text-[14vw] sm:text-[13vw] md:text-[11.8vw] font-black tracking-tighter hero-text-stroke-white uppercase leading-[0.88] select-none">
            Engineer
          </span>
        </motion.div>
      </div>

      {/* Floating Discipline Badge (Bottom Center) */}
      <div className="relative z-20 mb-4 sm:mb-6 flex items-center justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/25 shadow-md text-xs font-mono text-white"
        >
          <Sparkles className="w-3.5 h-3.5 text-white" />
          <span>Full-Stack Architecture • Autonomous Robotics</span>
        </motion.div>
      </div>
    </section>
  );
};
