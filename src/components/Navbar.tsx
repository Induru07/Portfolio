import React from 'react';
import { portfolioData } from '../data/portfolioData';

interface NavbarProps {
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  return (
    <header className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-6 sm:pt-8 pb-4 flex flex-col md:flex-row md:items-start justify-between gap-4 text-xs sm:text-sm text-neutral-800 z-40 relative">
      {/* Brand / Copyright identifier */}
      <a
        href="#hero"
        className="group inline-flex items-center gap-2 font-mono tracking-tight text-neutral-900 font-medium hover:text-[#3b66ff] transition-colors"
      >
        <span className="inline-block transition-transform duration-300 group-hover:rotate-45 font-sans">
          ©
        </span>
        <span>Code by {portfolioData.profile.firstName}</span>
      </a>

      {/* Intro statement on the right */}
      <div className="flex flex-col md:items-end text-neutral-500 max-w-md font-sans leading-relaxed text-xs sm:text-[13px] md:text-right">
        <p>
          Passionate Engineer &amp; Full-Stack Developer, dedicated to crafting
          high-performance backends and autonomous embedded systems.
        </p>
        <button
          onClick={onOpenContact}
          className="mt-2 inline-flex items-center gap-1.5 font-medium text-neutral-900 hover:text-[#3b66ff] transition-colors md:hidden text-xs underline underline-offset-4"
        >
          Get in touch ↗
        </button>
      </div>
    </header>
  );
};

