import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface HeroProps {
  onScrollToProjects: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onScrollToProjects }) => {
  return (
    <section
      id="hero"
      className="relative min-h-[82vh] md:min-h-[88vh] flex flex-col items-center justify-between overflow-hidden px-4 sm:px-6 pt-4 pb-8"
    >
      {/* Massive Typographic Backdrop behind the portrait */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="whitespace-nowrap text-center"
        >
          <span className="block text-[15vw] sm:text-[14vw] md:text-[13vw] font-black tracking-tighter text-neutral-200/70 uppercase leading-none select-none">
            Developer &amp;
          </span>
          <span className="block text-[13vw] sm:text-[12vw] md:text-[11vw] font-black tracking-tighter text-neutral-200/50 uppercase leading-none select-none -mt-4 sm:-mt-8 md:-mt-12">
            Engineer
          </span>
        </motion.div>
      </div>

      {/* Floating Explore Badge near shoulder */}
      <div className="absolute right-6 sm:right-12 md:right-24 lg:right-32 top-16 sm:top-24 z-20">
        <motion.button
          onClick={onScrollToProjects}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          whileHover={{ scale: 1.1, rotate: 15 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-neutral-300 bg-white/80 backdrop-blur-md shadow-sm flex items-center justify-center group cursor-pointer transition-all hover:border-neutral-900"
          aria-label="Scroll to explore projects"
        >
          <ArrowDown className="w-5 h-5 text-neutral-800 transition-transform duration-300 group-hover:translate-y-1" />
          <span className="sr-only">Explore Projects</span>
        </motion.button>
      </div>

      {/* Centered Portrait Image Container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl mx-auto flex flex-col items-center mt-auto"
      >
        <div className="relative group w-full flex justify-center">
          <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-neutral-200/80 bg-neutral-100">
            <img
              src="/induru-potrait.jpeg"
              alt={portfolioData.profile.name}
              className="w-full max-h-[55vh] sm:max-h-[64vh] object-cover object-top sm:object-center grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.02]"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

