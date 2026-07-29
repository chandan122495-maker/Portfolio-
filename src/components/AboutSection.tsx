import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, BookOpen, Compass, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const profile = PORTFOLIO_DATA.profile;

  return (
    <section id="about" className="py-24 px-4 md:px-8 max-w-7xl mx-auto border-t border-white/10 relative">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <span className="text-xs uppercase font-mono tracking-widest text-[var(--accent-color)] mb-2 block">
            // 01. PHILOSOPHY & BACKGROUND
          </span>
          <h2 className="editorial-subtitle text-white">ABOUT CHANDAN S</h2>
        </div>
        <p className="text-zinc-400 text-sm max-w-md font-mono">
          Bridging radical frontend aesthetics with deep machine learning architecture.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Portrait & Stats */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          {/* Portrait Image Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative group rounded-3xl overflow-hidden border border-white/15 bg-zinc-900 p-2 shadow-2xl"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-zinc-950">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80"
                alt={profile.name}
                className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-300">
                  <MapPin className="w-3.5 h-3.5 text-[var(--accent-color)]" />
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Key Stat Grid */}
          <div className="grid grid-cols-2 gap-4">
            {profile.stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-5 rounded-2xl bg-zinc-900/60 border border-white/10 hover:border-white/30 transition-all hover:-translate-y-1"
              >
                <div className="text-3xl font-extrabold text-white tracking-tight mb-1 font-mono">
                  {stat.value}
                </div>
                <div className="text-xs uppercase tracking-wider font-mono text-zinc-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column: Bio & Core Values & Education */}
        <div className="lg:col-span-7 flex flex-col gap-10">
          {/* Extended Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-zinc-300 leading-relaxed text-base md:text-lg"
          >
            <p className="font-light text-zinc-200">
              {profile.bioShort}
            </p>
            {profile.bioLong.map((paragraph, i) => (
              <p key={i} className="text-zinc-400 text-sm md:text-base font-light">
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Core Values Section */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-400 flex items-center gap-2">
              <Compass className="w-4 h-4 text-[var(--accent-color)]" />
              <span>CORE ENGINEERING VALUES</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {profile.values.map((val, i) => (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="interactive-card p-5 rounded-2xl bg-zinc-950 border border-white/10 hover:border-[var(--accent-color)] hover:shadow-[0_0_20px_var(--accent-glow)] transition-all group"
                >
                  <CheckCircle2 className="w-4 h-4 text-[var(--accent-color)] mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="font-bold text-white text-sm mb-2">{val.title}</h4>
                  <p className="text-zinc-400 text-xs leading-normal font-light">{val.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Timeline */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-400 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[var(--accent-color)]" />
              <span>ACADEMIC FOUNDATION</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {profile.education.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-5 rounded-2xl bg-zinc-900/40 border border-white/10 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--accent-color)] block mb-1">
                      {edu.year}
                    </span>
                    <h4 className="font-bold text-white text-sm">{edu.degree}</h4>
                  </div>
                  <p className="text-zinc-400 text-xs mt-3 font-mono">{edu.school}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
