import React, { useState, useEffect } from 'react';
import { ArrowUp, Clock, Command } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          timeZoneName: 'short',
        })
      );
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-4 md:px-8 border-t border-white/10 bg-zinc-950 text-xs font-mono text-zinc-500 relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Info */}
        <div className="flex flex-wrap items-center gap-4 text-center md:text-left">
          <span className="text-white font-bold tracking-tight">
            © {new Date().getFullYear()} {PORTFOLIO_DATA.profile.name}
          </span>
          <span className="hidden md:inline">|</span>
          <span className="flex items-center gap-1.5 text-zinc-400">
            <Clock className="w-3.5 h-3.5 text-[var(--accent-color)]" />
            <span>SYS_TIME: {timeStr || '12:00:00 UTC'}</span>
          </span>
        </div>

        {/* Middle Social Links */}
        <div className="flex items-center gap-6">
          <a
            href={PORTFOLIO_DATA.profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href={PORTFOLIO_DATA.profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={PORTFOLIO_DATA.profile.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Twitter
          </a>
        </div>

        {/* Right Back to Top */}
        <div className="flex items-center gap-4">
          <span className="hidden lg:flex items-center gap-1 text-[10px] text-zinc-600 uppercase">
            <Command className="w-3 h-3" /> ESC to close overlays
          </span>
          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-zinc-900 border border-white/10 text-zinc-300 hover:text-white hover:border-white transition-all flex items-center gap-2 group"
            aria-label="Scroll to top"
          >
            <span className="uppercase tracking-wider text-[10px] hidden sm:inline">Top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform text-[var(--accent-color)]" />
          </button>
        </div>
      </div>
    </footer>
  );
};
