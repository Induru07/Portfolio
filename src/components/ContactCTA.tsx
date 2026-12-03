import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface ContactCTAProps {
  onOpenContact: () => void;
}

export const ContactCTA: React.FC<ContactCTAProps> = ({ onOpenContact }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="contact"
      className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-20 sm:pt-28 pb-16 sm:pb-24 relative"
    >
      {/* Intro label */}
      <span className="text-xs sm:text-sm font-mono text-neutral-400 mb-4 block">
        That's all for now.
      </span>

      {/* Big Headline */}
      <div className="mb-14 sm:mb-20">
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-neutral-900 leading-[1.08]">
          Got a project in mind?
          <br />
          Let's talk
        </h2>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-neutral-500">
          Prefer a quick chat?{' '}
          <a
            href="https://wa.me/94710334085?text=Hi%20Induru%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-neutral-700 transition-colors hover:text-[#3b66ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b66ff] focus-visible:ring-offset-2"
          >
            Chat on WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="/hire"
            className="inline-flex items-center gap-1 font-semibold text-neutral-900 underline underline-offset-4 transition-colors hover:text-[#3b66ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b66ff] focus-visible:ring-offset-2"
          >
            Discuss a Project <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Horizontal Divider Line with Floating Blue Circle Button Overlapping */}
      <div className="relative my-8 sm:my-12">
        {/* The line */}
        <div className="w-full h-[1px] bg-neutral-300" />

        {/* The Blue Circle Button positioned right on top of the line */}
        <div className="absolute right-4 sm:right-16 md:right-28 lg:right-36 -top-14 sm:-top-16 z-20">
          <motion.button
            onClick={onOpenContact}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full bg-[#3b66ff] hover:bg-[#2e57eb] text-white font-semibold text-xs sm:text-sm md:text-base flex items-center justify-center shadow-glow-blue cursor-pointer transition-colors duration-300 group"
            aria-label="Get in touch"
          >
            <span className="relative z-10 transition-transform duration-300 group-hover:scale-105">
              Get in touch
            </span>
          </motion.button>
        </div>
      </div>

      {/* Contact Details beneath the line */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pt-8 text-xs sm:text-sm">
        {/* Email */}
        <div>
          <span className="text-neutral-400 font-mono text-[11px] block mb-1">
            Email
          </span>
          <div className="flex items-center gap-2">
            <a
              href={`mailto:${portfolioData.profile.email}`}
              className="font-medium text-neutral-900 hover:text-[#3b66ff] transition-colors break-all"
            >
              {portfolioData.profile.email}
            </a>
            <button
              onClick={handleCopyEmail}
              className="p-1 rounded hover:bg-neutral-200 transition-colors text-neutral-500 flex-shrink-0"
              title="Copy email"
              aria-label="Copy email address"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
          {copied && (
            <span className="text-[11px] font-mono text-emerald-600 mt-0.5 block">
              Copied to clipboard!
            </span>
          )}
        </div>

        {/* Phone */}
        <div>
          <span className="text-neutral-400 font-mono text-[11px] block mb-1">
            Phone
          </span>
          <a
            href={`tel:${portfolioData.profile.phone.replace(/\s+/g, '')}`}
            className="font-medium text-neutral-900 hover:text-[#3b66ff] transition-colors"
          >
            {portfolioData.profile.phone}
          </a>
        </div>

        {/* Location & University */}
        <div>
          <span className="text-neutral-400 font-mono text-[11px] block mb-1">
            University &amp; Location
          </span>
          <p className="font-medium text-neutral-900">
            {portfolioData.profile.university}
          </p>
          <p className="text-neutral-500 text-xs">
            {portfolioData.profile.location}
          </p>
        </div>

        {/* Socials / Direct Profiles */}
        <div>
          <span className="text-neutral-400 font-mono text-[11px] block mb-1">
            Network &amp; Profiles
          </span>
          <div className="flex items-center gap-4">
            <a
              href={portfolioData.profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-neutral-800 hover:text-[#3b66ff] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href={portfolioData.profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-neutral-800 hover:text-[#3b66ff] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

