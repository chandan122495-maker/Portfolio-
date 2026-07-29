import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const TestimonialsSection: React.FC = () => {
  const testimonials = PORTFOLIO_DATA.testimonials;
  // Duplicate array for smooth infinite marquee looping
  const marqueeItems = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="py-24 max-w-full overflow-hidden border-t border-white/10 relative">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12">
        <span className="text-xs uppercase font-mono tracking-widest text-[var(--accent-color)] mb-2 block">
          // 07. ENDORSEMENTS
        </span>
        <h2 className="editorial-subtitle text-white">WHAT LEADERS SAY</h2>
      </div>

      {/* Infinite Horizontal Marquee Carousel */}
      <div className="relative w-full flex overflow-x-hidden group py-4">
        {/* Soft edge fades */}
        <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        <motion.div
          animate={{ x: ['0%', '-33.33%'] }}
          transition={{
            repeat: Infinity,
            duration: 35,
            ease: 'linear',
          }}
          className="flex items-center gap-6 shrink-0 group-hover:[animation-play-state:paused]"
        >
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="w-[350px] md:w-[450px] shrink-0 bg-zinc-950 border border-white/10 hover:border-[var(--accent-color)] rounded-3xl p-6 md:p-8 shadow-xl transition-all hover:-translate-y-1"
            >
              <Quote className="w-8 h-8 text-[var(--accent-color)] opacity-60 mb-4" />
              <p className="text-zinc-300 text-sm md:text-base font-light italic leading-relaxed mb-6">
                "{item.quote}"
              </p>

              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="w-11 h-11 rounded-full object-cover grayscale border border-white/20"
                />
                <div>
                  <h4 className="font-bold text-white text-sm">{item.author}</h4>
                  <p className="text-xs font-mono text-zinc-400">
                    {item.role} • <span className="text-[var(--accent-color)]">{item.company}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
