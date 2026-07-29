import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, ChevronRight, Zap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  const experiences = PORTFOLIO_DATA.experience;
  const [expandedId, setExpandedId] = useState<string>(experiences[0].id);

  return (
    <section id="experience" className="py-24 px-4 md:px-8 max-w-7xl mx-auto border-t border-white/10 relative">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <span className="text-xs uppercase font-mono tracking-widest text-[var(--accent-color)] mb-2 block">
            // 04. CAREER TRAJECTORY
          </span>
          <h2 className="editorial-subtitle text-white">PROFESSIONAL EXPERIENCE</h2>
        </div>
        <p className="text-zinc-400 text-sm max-w-md font-mono">
          Proven track record leading engineering teams and building production AI systems.
        </p>
      </div>

      {/* Vertical Animated Timeline */}
      <div className="relative pl-6 md:pl-10 border-l border-white/15 space-y-12">
        {experiences.map((exp, idx) => {
          const isExpanded = expandedId === exp.id;
          return (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative group"
            >
              {/* Timeline Node Pin */}
              <div
                className={`absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                  isExpanded
                    ? 'bg-[var(--accent-color)] border-[var(--accent-color)] shadow-[0_0_15px_var(--accent-glow)] scale-125'
                    : 'bg-black border-white/30 group-hover:border-white'
                }`}
              />

              {/* Experience Card */}
              <div
                onClick={() => setExpandedId(isExpanded ? '' : exp.id)}
                className={`interactive-card cursor-pointer rounded-3xl border p-6 md:p-8 transition-all duration-300 ${
                  isExpanded
                    ? 'bg-zinc-950 border-[var(--accent-color)] shadow-[0_0_30px_var(--accent-glow)]'
                    : 'bg-zinc-950/60 border-white/10 hover:border-white/30'
                }`}
              >
                {/* Header Row */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-bold text-white group-hover:text-[var(--accent-color)] transition-colors">
                        {exp.role}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-400">
                        {exp.type}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-zinc-300 mt-1 flex items-center gap-2">
                      <Briefcase className="w-3.5 h-3.5 text-[var(--accent-color)]" />
                      <span>{exp.company}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-white/10">
                      <Calendar className="w-3.5 h-3.5 text-[var(--accent-color)]" />
                      {exp.period}
                    </span>
                    <ChevronRight
                      className={`w-5 h-5 text-zinc-500 transition-transform ${
                        isExpanded ? 'rotate-90 text-[var(--accent-color)]' : ''
                      }`}
                    />
                  </div>
                </div>

                {/* Key Deliverables & Details */}
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.4 }}
                    className="mt-6 pt-6 border-t border-white/10 space-y-4"
                  >
                    {/* Key Impact Metric */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--accent-color)]/10 border border-[var(--accent-color)]/30 text-xs font-mono text-[var(--accent-color)]">
                      <Zap className="w-3.5 h-3.5" />
                      <span>IMPACT: {exp.metrics}</span>
                    </div>

                    {/* Bullet Points */}
                    <ul className="space-y-2 text-sm text-zinc-300 font-light">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="text-[var(--accent-color)] font-mono font-bold">›</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack Tags */}
                    <div className="pt-2 flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-zinc-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
