import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  User,
  FolderGit2,
  Cpu,
  Award,
  Mail,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';

interface FloatingDockProps {
  onOpenContact: () => void;
}

export const FloatingDock: React.FC<FloatingDockProps> = ({ onOpenContact }) => {
  const [activeSection, setActiveSection] = useState('hero');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'projects', 'skills', 'experience', 'contact'];
      const scrollPos = window.scrollY + window.innerHeight * 0.35;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home', icon: Home, href: '#hero' },
    { id: 'about', label: 'About', icon: User, href: '#about' },
    { id: 'projects', label: 'Projects', icon: FolderGit2, href: '#projects' },
    { id: 'skills', label: 'Skills', icon: Cpu, href: '#skills' },
    { id: 'experience', label: 'Leadership', icon: Award, href: '#experience' },
  ];

  return (
    <div className="relative z-40 mx-auto mt-4 w-fit max-w-[calc(100vw-1rem)] px-3 py-2 md:fixed md:bottom-6 md:left-1/2 md:mx-0 md:mt-0 md:-translate-x-1/2 md:z-50">
      <motion.nav
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5, ease: 'easeOut' }}
        className="glass-dock flex items-center gap-1 rounded-full px-2 py-1.5 shadow-2xl sm:gap-2 sm:px-3 sm:py-2"
        role="navigation"
        aria-label="Quick Navigation Dock"
      >
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <div
              key={item.id}
              className="relative"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <a
                href={item.href}
                className={`relative p-2.5 sm:p-3 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isActive
                    ? 'text-white bg-white/15 shadow-inner'
                    : 'text-neutral-400 hover:text-white hover:bg-white/10'
                }`}
                aria-label={item.label}
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200" />
                {isActive && (
                  <motion.div
                    layoutId="activeDockDot"
                    className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-[#3b66ff]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </a>

              {/* Tooltip */}
              <AnimatePresence>
                {hoveredIdx === idx && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 5, scale: 0.95 }}
                    className="absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-neutral-900/90 text-neutral-200 text-[11px] font-medium whitespace-nowrap border border-white/10 shadow-lg pointer-events-none"
                  >
                    {item.label}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {/* Divider */}
        <div className="w-[1px] h-6 bg-white/15 mx-1" />

        {/* Contact Trigger */}
        <div
          className="relative"
          onMouseEnter={() => setHoveredIdx(99)}
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <button
            onClick={onOpenContact}
            className="p-2.5 sm:p-3 rounded-full flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/10 transition-all duration-300"
            aria-label="Contact Induru"
          >
            <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <AnimatePresence>
            {hoveredIdx === 99 && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 5, scale: 0.95 }}
                className="absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-neutral-900/90 text-neutral-200 text-[11px] font-medium whitespace-nowrap border border-white/10 shadow-lg pointer-events-none"
              >
                Contact
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Socials: GitHub */}
        <div
          className="relative hidden sm:block"
          onMouseEnter={() => setHoveredIdx(100)}
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <a
            href={portfolioData.profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 sm:p-3 rounded-full flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/10 transition-all duration-300"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4 sm:w-5 sm:h-5" />
          </a>
          <AnimatePresence>
            {hoveredIdx === 100 && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 5, scale: 0.95 }}
                className="absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-neutral-900/90 text-neutral-200 text-[11px] font-medium whitespace-nowrap border border-white/10 shadow-lg pointer-events-none"
              >
                GitHub
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Socials: LinkedIn */}
        <div
          className="relative hidden sm:block"
          onMouseEnter={() => setHoveredIdx(101)}
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <a
            href={portfolioData.profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 sm:p-3 rounded-full flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/10 transition-all duration-300"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="w-4 h-4 sm:w-5 sm:h-5" />
          </a>
          <AnimatePresence>
            {hoveredIdx === 101 && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 5, scale: 0.95 }}
                className="absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-neutral-900/90 text-neutral-200 text-[11px] font-medium whitespace-nowrap border border-white/10 shadow-lg pointer-events-none"
              >
                LinkedIn
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>
    </div>
  );
};
