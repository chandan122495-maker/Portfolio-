import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Eye } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { MagneticButton } from './MagneticButton';
import { GithubIcon } from './SocialIcons';

export const ProjectsSection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const projects = PORTFOLIO_DATA.projects;
  const categories = ['All', 'AI', 'Full Stack', 'Systems', 'Frontend'];

  const filteredProjects =
    selectedFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedFilter);

  return (
    <section id="projects" className="py-24 px-4 md:px-8 max-w-7xl mx-auto border-t border-white/10 relative">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <span className="text-xs uppercase font-mono tracking-widest text-[var(--accent-color)] mb-2 block">
            // 03. FEATURED WORK
          </span>
          <h2 className="editorial-subtitle text-white">SELECTED PROJECTS</h2>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 bg-zinc-950 p-1.5 rounded-full border border-white/10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all ${
                selectedFilter === cat
                  ? 'bg-white text-black font-bold shadow-md'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence>
          {filteredProjects.map((project, idx) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="interactive-card group relative rounded-3xl border border-white/10 bg-zinc-950/80 overflow-hidden hover:border-[var(--accent-color)] transition-all duration-500 shadow-2xl hover:shadow-[0_0_35px_var(--accent-glow)] flex flex-col justify-between"
            >
              <div>
                {/* Project Media Container */}
                <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900 border-b border-white/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent opacity-80" />

                  {/* Top Badge Overlay */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                    <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-[10px] font-mono text-[var(--accent-color)] uppercase tracking-wider font-bold">
                      {project.category}
                    </span>
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="pointer-events-auto p-2 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-white hover:bg-white hover:text-black transition-colors"
                      title="Inspect Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6 md:p-8 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-[var(--accent-color)] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs font-mono text-zinc-400 mt-1">{project.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-zinc-400 text-sm font-light leading-relaxed">
                    {project.description}
                  </p>

                  {/* Metrics Badges */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.metrics.slice(0, 2).map((m) => (
                      <span
                        key={m}
                        className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-mono text-zinc-300"
                      >
                        ⚡ {m}
                      </span>
                    ))}
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((t) => (
                      <span key={t} className="text-[10px] font-mono text-zinc-500">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="p-6 md:px-8 border-t border-white/5 flex items-center justify-between bg-white/[0.02]">
                <button
                  onClick={() => setActiveModalProject(project)}
                  className="text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>Architecture Specs</span>
                  <span className="text-[var(--accent-color)]">→</span>
                </button>

                <div className="flex items-center gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                    aria-label="GitHub Repository"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <MagneticButton strength={0.2}>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full bg-white text-black hover:bg-[var(--accent-color)] transition-colors"
                      aria-label="Live Demo"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Project Deep Dive Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
