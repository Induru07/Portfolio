import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';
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
      <div
        className="hero-background-type absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none z-0 pb-16 sm:pb-24 md:pb-32 overflow-hidden"
        aria-hidden="true"
      >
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
            Undergrad
          </span>
        </motion.div>
      </div>

      {/* Accessible identity and primary portfolio action */}
      <div className="absolute inset-x-0 top-5 sm:top-8 z-30 px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.65, ease: 'easeOut' }}
          className="w-full max-w-7xl mx-auto flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:justify-between"
        >
          <div className="max-w-xl text-white drop-shadow-md">
            <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-white/80 sm:text-xs">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Software Engineering &amp; Robotics
              </span>
              <a
                href="/hire"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-neutral-900/35 px-3 py-1.5 text-[11px] font-medium text-white/90 shadow-sm backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-neutral-900/55 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                Open to selected freelance projects
                <span aria-hidden="true">→</span>
              </a>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none">
              Induru Adeesha
            </h1>
            <p className="mt-3 max-w-lg text-sm sm:text-base leading-relaxed text-white/90">
              Computer Science &amp; Engineering undergraduate at the University of
              Moratuwa. I build backend systems and autonomous robots.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:mt-2">
            <motion.a
              href="#projects"
              onClick={(event) => {
                event.preventDefault();
                onScrollToProjects();
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/15 px-4 py-2.5 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition-colors hover:bg-white hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-600"
            >
              <span>View Projects</span>
              <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </motion.a>

            <motion.a
              href="/hire"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-neutral-900 shadow-lg transition-colors hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-600"
            >
              <span>Hire Me</span>
              <span aria-hidden="true">↗</span>
            </motion.a>

            <motion.a
              href="/Induru%20Adeesha%20Walliwala%20Gamage%20CV%20.pdf"
              download="Induru-Adeesha-CV.pdf"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-full border border-white/35 bg-neutral-900/75 px-4 py-2.5 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition-colors hover:bg-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Download CV</span>
              <Download className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* ======================================================== */}
      {/* LAYER 2: Transparent Portrait IN FRONT of Letters         */}
      {/* Zero letters on top, pure cutout in front of text        */}
      {/* ======================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-xl sm:max-w-2xl md:max-w-3xl lg:max-w-4xl mx-auto flex flex-col items-center justify-end"
      >
        <div className="relative group w-full flex justify-center">
          <img
            src="/induru-potrait.png"
            alt={`Portrait of ${portfolioData.profile.name}`}
            className="w-full h-auto max-h-[72vh] sm:max-h-[80vh] md:max-h-[85vh] object-contain object-bottom drop-shadow-2xl transition-all duration-700"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </motion.div>
    </section>
  );
};
