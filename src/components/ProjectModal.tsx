import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle, Zap, Code } from 'lucide-react';
import type { Project } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { GithubIcon } from './SocialIcons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-8 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="relative w-full max-w-4xl bg-zinc-950 border border-white/20 rounded-3xl overflow-hidden shadow-2xl z-10 my-auto max-h-[90vh] flex flex-col"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between p-6 border-b border-white/10 bg-zinc-900/60 sticky top-0 backdrop-blur-md z-20">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-[var(--accent-color)]/10 text-[var(--accent-color)] text-xs font-mono font-bold uppercase tracking-wider border border-[var(--accent-color)]/30">
                {project.category}
              </span>
              <h3 className="text-lg md:text-xl font-bold text-white tracking-tight">{project.title}</h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content Scroll Area */}
          <div className="p-6 md:p-8 overflow-y-auto space-y-8">
            {/* Project Image */}
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/15 bg-zinc-900">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
              />
            </div>

            {/* Overview & Subtitle */}
            <div>
              <p className="text-lg md:text-xl font-light text-zinc-200 mb-3">{project.subtitle}</p>
              <p className="text-zinc-400 text-sm leading-relaxed">{project.fullDescription}</p>
            </div>

            {/* Key Performance Metrics */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase font-mono tracking-widest text-zinc-400 flex items-center gap-2">
                <Zap className="w-4 h-4 text-[var(--accent-color)]" />
                <span>BENCHMARKS & METRICS</span>
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric}
                    className="p-4 rounded-xl bg-zinc-900/60 border border-white/10 text-xs font-mono text-white flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-color)]" />
                    {metric}
                  </div>
                ))}
              </div>
            </div>

            {/* Architectural Features */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase font-mono tracking-widest text-zinc-400 flex items-center gap-2">
                <Code className="w-4 h-4 text-[var(--accent-color)]" />
                <span>KEY ARCHITECTURAL HIGHLIGHTS</span>
              </h4>
              <div className="space-y-2">
                {project.keyFeatures.map((feat) => (
                  <div
                    key={feat}
                    className="p-3.5 rounded-xl bg-zinc-900/40 border border-white/5 text-xs text-zinc-300 flex items-start gap-3"
                  >
                    <CheckCircle className="w-4 h-4 text-[var(--accent-color)] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Tags */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase font-mono tracking-widest text-zinc-400">TECH STACK</h4>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Action Buttons */}
          <div className="p-6 border-t border-white/10 bg-zinc-900/80 flex flex-wrap items-center justify-between gap-4 sticky bottom-0 backdrop-blur-md">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900 border border-white/20 text-white text-xs font-mono hover:border-white transition-all"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Source Repository</span>
            </a>

            <MagneticButton strength={0.3}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--accent-color)] text-black text-xs font-bold uppercase tracking-wider hover:bg-white transition-all shadow-[0_0_20px_var(--accent-glow)]"
              >
                <span>Launch Live Preview</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
