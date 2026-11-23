import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle, Tag, FileCode2 } from 'lucide-react';
import { GithubIcon } from './Icons';
import { Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  // ESC key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => closeButtonRef.current?.focus());
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
      if (project) {
        previouslyFocusedRef.current?.focus();
        previouslyFocusedRef.current = null;
      }
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-neutral-950/70 backdrop-blur-sm transition-opacity"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-neutral-900 border border-neutral-700/80 text-white shadow-2xl p-6 sm:p-8 z-10"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            {/* Close Button */}
            <button
              ref={closeButtonRef}
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-full bg-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-700 transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Category badge */}
            <div className="flex items-center gap-2 mb-3">
              <Tag className="w-3.5 h-3.5 text-[#3b66ff]" />
              <span className="text-xs font-mono uppercase tracking-wider text-[#3b66ff] font-semibold">
                {project.category}
              </span>
            </div>

            {/* Project Title */}
            <h2
              id="modal-title"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4 pr-10"
            >
              {project.title}
            </h2>

            {/* Preview Image */}
            <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800 mb-6">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Description */}
            <div className="space-y-4 text-neutral-300 text-sm sm:text-base leading-relaxed mb-6">
              <p>{project.fullDescription}</p>
            </div>

            {/* Optional engineering case study */}
            {project.caseStudy && (
              <section className="mb-6 pt-4 border-t border-neutral-800">
                <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold mb-4">
                  Engineering Case Study
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ['01 / Mission', project.caseStudy.objective],
                    ['02 / Localization & Control', project.caseStudy.localization],
                    ['03 / Unreliable Estimate', project.caseStudy.unreliableEstimate],
                  ].map(([label, copy]) => (
                    <article
                      key={label}
                      className="rounded-2xl border border-neutral-800 bg-neutral-950/55 p-4 sm:p-5 last:sm:col-span-2"
                    >
                      <h4 className="mb-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-[#6f8cff]">
                        {label}
                      </h4>
                      <p className="text-xs sm:text-sm leading-relaxed text-neutral-300">
                        {copy}
                      </p>
                    </article>
                  ))}
                </div>

                <div className="mt-4 rounded-2xl border border-[#3b66ff]/35 bg-[#3b66ff]/10 p-4 sm:p-5">
                  <h4 className="mb-3 text-[11px] font-mono font-semibold uppercase tracking-wider text-[#8da2ff]">
                    04 / Reproduce a Scenario
                  </h4>
                  <code className="block overflow-x-auto rounded-xl bg-neutral-950 px-3 py-2.5 text-xs leading-relaxed text-neutral-100">
                    {project.caseStudy.reproductionCommand}
                  </code>
                  <p className="mt-3 text-xs leading-relaxed text-neutral-400">
                    {project.caseStudy.reproductionNote}
                  </p>
                </div>
              </section>
            )}

            {/* Key Engineering Highlights */}
            {project.highlights && project.highlights.length > 0 && (
              <div className="mb-6 pt-4 border-t border-neutral-800">
                <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold mb-3">
                  Technical Architecture Highlights
                </h3>
                <div className="space-y-2">
                  {project.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-200">
                      <CheckCircle className="w-4 h-4 text-[#3b66ff] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            <div className="mb-8 pt-4 border-t border-neutral-800">
              <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold mb-3">
                Technologies &amp; Libraries
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-md bg-neutral-800/90 border border-neutral-700/80 text-xs font-mono text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-neutral-800">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full bg-[#3b66ff] hover:bg-[#2851eb] text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 shadow-glow-blue transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Launch Live Subdomain ({project.liveUrl.replace('https://', '')})</span>
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 border border-neutral-700 transition-all"
              >
                <GithubIcon className="w-4 h-4" />
                <span>View GitHub Repository</span>
              </a>
              {project.caseStudy?.sourceUrl && (
                <a
                  href={project.caseStudy.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 border border-neutral-700 transition-all"
                >
                  <FileCode2 className="w-4 h-4" />
                  <span>{project.caseStudy.sourceLabel ?? 'Inspect implementation'}</span>
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
