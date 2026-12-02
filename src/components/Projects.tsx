import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react';
import { GithubIcon } from './Icons';
import { portfolioData, Project } from '../data/portfolioData';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = portfolioData.projects.filter(
    (project) => project.visible,
  );

  const displayedProjects = showAll
    ? visibleProjects
    : visibleProjects.filter((project) => project.featured);

  return (
    <section id="projects" className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-24">
      {/* Header matching Figma */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
        <div>
          <span className="text-xs uppercase font-mono tracking-widest text-[#3b66ff] font-semibold mb-2 block">
            Featured Portfolio
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900">
            Impressive Works
          </h2>
        </div>

        <p className="max-w-md text-xs sm:text-sm font-medium tracking-wide text-neutral-500 uppercase leading-relaxed md:text-right">
          A curated selection of systems showcasing backend resilience, embedded
          firmware, robotics, and applied machine learning.
        </p>
      </div>

      {/* 2-Column Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
        <AnimatePresence>
          {displayedProjects.map((project, idx) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group flex flex-col cursor-pointer rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b66ff] focus-visible:ring-offset-4"
              onClick={() => onSelectProject(project)}
              onKeyDown={(event) => {
                if (event.target !== event.currentTarget) return;
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onSelectProject(project);
                }
              }}
              role="button"
              tabIndex={0}
              aria-haspopup="dialog"
              aria-label={`Open details for ${project.title}`}
            >
              {/* Image Preview Container */}
              <div className="relative aspect-[16/10] w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-200/80 shadow-sm transition-all duration-500 group-hover:shadow-xl group-hover:border-neutral-400 group-hover:-translate-y-1">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Overlay actions on hover */}
                <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4 sm:p-6 backdrop-blur-[2px]">
                  <div className="flex items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="px-3 py-1.5 rounded-full bg-white text-neutral-900 text-xs font-semibold flex items-center gap-1.5 shadow-md hover:bg-neutral-100 transition-all hover:scale-105"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="px-3 py-1.5 rounded-full bg-neutral-900/90 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md hover:bg-black transition-all hover:scale-105 border border-white/10"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Code</span>
                    </a>
                  </div>

                  <span className="text-[11px] font-mono font-medium text-white/90 bg-black/60 px-2.5 py-1 rounded-full border border-white/10">
                    Click for Architecture ↗
                  </span>
                </div>
              </div>

              {/* Title & Arrow Row */}
              <div className="mt-4 sm:mt-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-neutral-300 flex items-center justify-center transition-all duration-300 group-hover:border-neutral-900 group-hover:bg-neutral-900 group-hover:text-white">
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-neutral-900 group-hover:text-[#3b66ff] transition-colors">
                    {project.title}
                  </h3>
                </div>

                <span className="text-xs font-mono text-neutral-400">
                  {project.category.split('&')[0]}
                </span>
              </div>

              {/* Short summary */}
              <p className="mt-2 text-xs sm:text-sm text-neutral-600 line-clamp-2 leading-relaxed">
                {project.shortDescription}
              </p>

              {/* Tags */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tags.slice(0, 3).map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-600 border border-neutral-200/60"
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 3 && (
                  <span className="text-[11px] font-mono px-1.5 py-0.5 text-neutral-400">
                    +{project.tags.length - 3}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Explore More Toggle Button */}
      <div className="mt-12 sm:mt-16 flex justify-center">
        <button
          onClick={() => setShowAll(!showAll)}
          className="group relative inline-flex items-center gap-2.5 px-6 sm:px-8 py-3 rounded-full border border-neutral-300 bg-white text-xs sm:text-sm font-semibold text-neutral-800 shadow-sm hover:border-neutral-900 hover:shadow-md transition-all active:scale-95"
        >
          <Sparkles className="w-4 h-4 text-[#3b66ff] transition-transform group-hover:rotate-12" />
          <span>
            {showAll
              ? 'Show Featured Projects Only'
              : `+ Explore All (${visibleProjects.length}) Projects`}
          </span>
        </button>
      </div>

      <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl bg-[#09090b] p-6 text-white sm:mt-16 sm:flex-row sm:items-center sm:p-8">
        <p className="max-w-2xl text-lg font-semibold leading-snug tracking-tight sm:text-xl">
          Need a fast website or custom web app for your business?
        </p>
        <a
          href="/hire"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#3b66ff] px-5 py-3 text-sm font-semibold text-white shadow-glow-blue transition-all hover:bg-[#2851eb] active:scale-[0.98]"
        >
          Let&apos;s build it <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
};
