import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, Terminal, Sparkles, ChevronDown } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './SocialIcons';

export const HeroSection: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = PORTFOLIO_DATA.profile.roles;

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [roles.length]);

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex flex-col justify-between items-center px-4 md:px-8 max-w-7xl mx-auto">
      {/* Top Status Badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="flex items-center gap-3 px-4 py-2 rounded-full bg-zinc-900/80 border border-white/10 text-xs font-mono text-zinc-300 backdrop-blur-md shadow-lg"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-color)] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-color)]"></span>
        </span>
        <span className="text-zinc-400">STATUS:</span>
        <span className="text-white font-semibold">{PORTFOLIO_DATA.profile.availability}</span>
      </motion.div>

      {/* Main Hero Copy Container */}
      <div className="w-full my-auto text-center flex flex-col items-center max-w-6xl">
        {/* Animated Role Rotator Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/5 text-xs md:text-sm uppercase tracking-widest text-zinc-400"
        >
          <Terminal className="w-4 h-4 text-[var(--accent-color)]" />
          <span>SPECIALIZATION:</span>
          <div className="h-6 overflow-hidden min-w-[180px] text-left">
            <AnimatePresence mode="wait">
              <motion.span
                key={roles[roleIndex]}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="inline-block font-bold text-white tracking-wider"
              >
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* GIANT EDITORIAL NAME HEADLINE */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="text-6xl sm:text-8xl md:text-[9.5rem] lg:text-[11rem] font-black tracking-tighter leading-none mb-4 text-white uppercase select-none drop-shadow-[0_10px_35px_rgba(0,0,0,0.9)]"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-100 to-zinc-400">
            CHANDAN
          </span>{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-color)] to-white">
            S
          </span>
        </motion.h1>

        {/* Sub-headline: Engineering the Intelligent Future */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="text-xl sm:text-2xl md:text-4xl font-extrabold tracking-tight text-zinc-200 mb-6 uppercase"
        >
          AI ENGINEER • FULL STACK DEVELOPER • RESEARCHER
        </motion.h2>

        {/* Subtitle / Bio Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="text-base md:text-xl text-zinc-400 font-light max-w-3xl leading-relaxed mb-10"
        >
          {PORTFOLIO_DATA.profile.tagline}
        </motion.p>

        {/* Dual Primary CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-10"
        >
          {/* Primary Work CTA */}
          <MagneticButton strength={0.3}>
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-bold uppercase tracking-wider text-xs md:text-sm hover:bg-[var(--accent-color)] transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_35px_var(--accent-glow)] transform hover:-translate-y-0.5"
            >
              <span>View Selected Work</span>
              <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
            </a>
          </MagneticButton>

          {/* Secondary Contact CTA */}
          <MagneticButton strength={0.3}>
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-zinc-900 border border-white/20 text-white font-bold uppercase tracking-wider text-xs md:text-sm hover:border-[var(--accent-color)] hover:text-[var(--accent-color)] transition-all"
            >
              <Sparkles className="w-4 h-4 text-[var(--accent-color)]" />
              <span>Initiate Contact</span>
            </a>
          </MagneticButton>
        </motion.div>

        {/* Social Quick Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="flex items-center gap-4 text-zinc-500 text-xs font-mono"
        >
          <span className="uppercase tracking-widest text-[10px] text-zinc-600">Connect:</span>
          <a
            href={PORTFOLIO_DATA.profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={PORTFOLIO_DATA.profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={PORTFOLIO_DATA.profile.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 hover:text-white transition-colors"
            aria-label="Twitter"
          >
            <TwitterIcon className="w-4 h-4" />
          </a>
        </motion.div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-6 flex flex-col items-center gap-2 text-zinc-500 text-xs font-mono uppercase tracking-widest"
      >
        <span>Scroll to Explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="p-2 rounded-full border border-white/10 text-zinc-400"
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
};
