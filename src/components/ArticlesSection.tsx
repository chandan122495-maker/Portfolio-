import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar, ArrowRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { Article } from '../data/portfolioData';
import { ArticleModal } from './ArticleModal';

export const ArticlesSection: React.FC = () => {
  const articles = PORTFOLIO_DATA.articles;
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  return (
    <section id="articles" className="py-24 px-4 md:px-8 max-w-7xl mx-auto border-t border-white/10 relative">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <span className="text-xs uppercase font-mono tracking-widest text-[var(--accent-color)] mb-2 block">
            // 06. THOUGHTS & WRITINGS
          </span>
          <h2 className="editorial-subtitle text-white">TECHNICAL ARTICLES</h2>
        </div>
      </div>

      {/* Grid of Article Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {articles.map((art, idx) => (
          <motion.div
            key={art.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            onClick={() => setSelectedArticle(art)}
            className="interactive-card cursor-pointer group bg-zinc-950 border border-white/10 hover:border-[var(--accent-color)] rounded-3xl p-6 md:p-8 shadow-xl hover:shadow-[0_0_25px_var(--accent-glow)] transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-4 pb-4 border-b border-white/5">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[var(--accent-color)]" />
                  {art.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[var(--accent-color)]" />
                  {art.readTime}
                </span>
              </div>

              <h3 className="text-lg md:text-xl font-bold text-white mb-3 group-hover:text-[var(--accent-color)] transition-colors leading-snug">
                {art.title}
              </h3>
              <p className="text-zinc-400 text-xs font-light leading-relaxed mb-6">
                {art.snippet}
              </p>
            </div>

            <div>
              <div className="flex flex-wrap gap-2 mb-6">
                {art.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-400"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/5 text-xs font-mono text-white group-hover:text-[var(--accent-color)] transition-colors">
                <span>Read Full Article</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Reader Modal */}
      <ArticleModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
    </section>
  );
};
