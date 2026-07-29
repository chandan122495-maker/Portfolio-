import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, Calendar, BookOpen } from 'lucide-react';
import type { Article } from '../data/portfolioData';

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  if (!article) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-8 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-xl"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="relative w-full max-w-3xl bg-zinc-950 border border-white/20 rounded-3xl overflow-hidden shadow-2xl z-10 my-auto max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10 bg-zinc-900/60 sticky top-0 backdrop-blur-md z-20">
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-[var(--accent-color)]" />
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">READING MODE</span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-white transition-colors"
              aria-label="Close article"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Article Scroll Body */}
          <div className="p-6 md:p-10 overflow-y-auto space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400 mb-4">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[var(--accent-color)]" />
                  {article.date}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[var(--accent-color)]" />
                  {article.readTime}
                </span>
              </div>
              <h2 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {article.title}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {article.tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-400"
                >
                  #{t}
                </span>
              ))}
            </div>

            <div className="border-t border-white/10 pt-6 space-y-4 text-zinc-300 text-base md:text-lg leading-relaxed font-light">
              <p className="font-semibold text-zinc-100">{article.snippet}</p>
              <p>{article.content}</p>
              <p>
                As we continue to evolve engineering methodologies for complex distributed platforms, maintaining clarity and consistency becomes paramount. The key takeaway is to build with intent, measure performance relentlessly, and refine UI ergonomics at every iteration.
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-white/10 bg-zinc-900/80 flex justify-end sticky bottom-0 backdrop-blur-md">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-white text-black font-bold uppercase text-xs tracking-wider hover:bg-[var(--accent-color)] transition-colors"
            >
              Done Reading
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
