import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface AboutProps {
  onOpenContact: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenContact }) => {
  return (
    <section id="about" className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        {/* Left Column: Big Lead Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7"
        >
          <p className="text-xl sm:text-2xl md:text-3xl lg:text-[28px] font-medium leading-relaxed tracking-tight text-neutral-900">
            {portfolioData.profile.bioIntro}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {portfolioData.stats.map((stat, idx) => (
              <div
                key={idx}
                className="px-3.5 py-1.5 rounded-full bg-neutral-100 border border-neutral-200/80 text-xs font-mono text-neutral-700"
              >
                <span className="text-neutral-400 mr-1.5">{stat.label}:</span>
                <span className="font-semibold text-neutral-900">{stat.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Detailed Narrative & Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="lg:col-span-5 flex flex-col justify-between h-full pt-1"
        >
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
            {portfolioData.profile.bioDetailed}
          </p>

          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
            <a
              href="#skills"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 hover:text-[#3b66ff] transition-colors"
            >
              <span>Explore Technical Skills</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              onClick={onOpenContact}
              className="text-xs text-neutral-500 hover:text-neutral-900 font-mono underline underline-offset-4"
            >
              {portfolioData.profile.email}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

