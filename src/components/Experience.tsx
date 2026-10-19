import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
        <div>
          <span className="text-xs uppercase font-mono tracking-widest text-[#3b66ff] font-semibold mb-2 block">
            Impact &amp; Responsibility
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900">
            Leadership &amp; Roles
          </h2>
        </div>

        <p className="max-w-md text-xs sm:text-sm font-medium tracking-wide text-neutral-500 uppercase leading-relaxed md:text-right">
          Spearheading university-wide robotics championships, IEEE technical
          congresses, and high-stakes hackathon logistics at University of Moratuwa.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {portfolioData.leadership.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="rounded-3xl p-6 sm:p-8 bg-white border border-neutral-200/90 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-neutral-400 transition-all duration-300"
          >
            <div>
              {/* Header Badge & Period */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-700">
                  <Award className="w-4 h-4 text-[#3b66ff]" />
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-500 bg-neutral-100/80 px-2.5 py-1 rounded-full">
                  <Calendar className="w-3 h-3" />
                  {item.period}
                </span>
              </div>

              {/* Role Title & Organization */}
              <h3 className="text-xl font-bold text-neutral-900 tracking-tight mb-1">
                {item.role}
              </h3>
              <p className="text-xs font-semibold text-[#3b66ff] uppercase tracking-wider mb-4">
                {item.organization}
              </p>

              {/* Description */}
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-6">
                {item.description}
              </p>
            </div>

            {/* Achievements */}
            {item.achievements && (
              <div className="pt-4 border-t border-neutral-100 space-y-2">
                {item.achievements.map((ach, aIdx) => (
                  <div key={aIdx} className="flex items-start gap-2 text-xs text-neutral-600">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span>{ach}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

