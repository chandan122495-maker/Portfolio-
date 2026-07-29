import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Layout, Server, Cloud, Database, Layers } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const skillCategories = PORTFOLIO_DATA.skills;

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-[var(--accent-color)]" />;
      case 'Layout':
        return <Layout className="w-5 h-5 text-[var(--accent-color)]" />;
      case 'Server':
        return <Server className="w-5 h-5 text-[var(--accent-color)]" />;
      case 'Cloud':
        return <Cloud className="w-5 h-5 text-[var(--accent-color)]" />;
      case 'Database':
        return <Database className="w-5 h-5 text-[var(--accent-color)] text-[var(--accent-color)]" />;
      default:
        return <Layers className="w-5 h-5 text-[var(--accent-color)]" />;
    }
  };

  const categoriesList = ['All', ...skillCategories.map((c) => c.category)];

  const filteredCategories =
    selectedCategory === 'All'
      ? skillCategories
      : skillCategories.filter((c) => c.category === selectedCategory);

  return (
    <section id="skills" className="py-24 px-4 md:px-8 max-w-7xl mx-auto border-t border-white/10 relative">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <span className="text-xs uppercase font-mono tracking-widest text-[var(--accent-color)] mb-2 block">
            // 02. TECHNICAL MATRIX
          </span>
          <h2 className="editorial-subtitle text-white">SKILLS & COMPETENCIES</h2>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap gap-2 bg-zinc-950 p-1.5 rounded-full border border-white/10">
          {categoriesList.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all ${
                selectedCategory === cat
                  ? 'bg-white text-black font-bold shadow-md'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Skill Category Cards */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredCategories.map((catGroup, idx) => (
            <motion.div
              layout
              key={catGroup.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="interactive-card bg-zinc-950/80 border border-white/10 hover:border-[var(--accent-color)] rounded-3xl p-6 shadow-xl hover:shadow-[0_0_25px_var(--accent-glow)] transition-all group flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                      {getCategoryIcon(catGroup.icon)}
                    </div>
                    <h3 className="font-bold text-white text-base tracking-tight">
                      {catGroup.category}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                    0{idx + 1}
                  </span>
                </div>

                {/* Skill Items */}
                <div className="space-y-4">
                  {catGroup.skills.map((skill) => (
                    <div key={skill.name} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-zinc-200 flex items-center gap-2">
                          {skill.name}
                          {skill.highlight && (
                            <span className="px-2 py-0.5 rounded-full bg-[var(--accent-color)]/10 text-[var(--accent-color)] text-[9px] font-mono border border-[var(--accent-color)]/30">
                              {skill.highlight}
                            </span>
                          )}
                        </span>
                        <span className="font-mono text-zinc-500">{skill.level}%</span>
                      </div>
                      {/* Animated Level Bar */}
                      <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden border border-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-zinc-400 to-[var(--accent-color)] rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
