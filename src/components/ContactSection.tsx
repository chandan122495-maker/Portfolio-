import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, Send, FileText, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { ResumeModal } from './ResumeModal';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './SocialIcons';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'AI & Full Stack Inquiry',
    message: '',
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', subject: 'AI & Full Stack Inquiry', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-8 max-w-7xl mx-auto border-t border-white/10 relative">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <span className="text-xs uppercase font-mono tracking-widest text-[var(--accent-color)] mb-2 block">
            // 08. INITIATE DIALOGUE
          </span>
          <h2 className="editorial-subtitle text-white">GET IN TOUCH</h2>
        </div>
        <p className="text-zinc-400 text-sm max-w-md font-mono">
          Have an ambitious project or advisory role? Let's engineer something remarkable.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Direct Links & Resume Button */}
        <div className="lg:col-span-5 space-y-8">
          {/* Quick Email Copy Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-3xl bg-zinc-950 border border-white/10 space-y-4"
          >
            <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 block">Direct Email</span>
            <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-zinc-900 border border-white/10">
              <div className="flex items-center gap-3 overflow-hidden text-ellipsis">
                <Mail className="w-4 h-4 text-[var(--accent-color)] shrink-0" />
                <span className="font-mono text-xs md:text-sm text-white truncate">
                  {PORTFOLIO_DATA.profile.email}
                </span>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors shrink-0 flex items-center gap-1 text-xs"
                aria-label="Copy email address"
              >
                {copied ? (
                  <span className="text-[var(--accent-color)] font-mono flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> Copied!
                  </span>
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </motion.div>

          {/* Interactive Download Resume Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <MagneticButton strength={0.2} className="w-full">
              <button
                onClick={() => setResumeOpen(true)}
                className="w-full p-6 rounded-3xl bg-zinc-900 hover:bg-zinc-850 border border-white/15 hover:border-[var(--accent-color)] text-left transition-all group flex items-center justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent-color)]">
                    <FileText className="w-4 h-4" />
                    <span>Curriculum Vitae</span>
                  </div>
                  <h3 className="font-bold text-white text-base group-hover:text-[var(--accent-color)] transition-colors">
                    Download Official Resume
                  </h3>
                </div>
                <span className="p-3 rounded-full bg-white/5 group-hover:bg-[var(--accent-color)] group-hover:text-black text-white transition-colors">
                  →
                </span>
              </button>
            </MagneticButton>
          </motion.div>

          {/* Social Matrix Links */}
          <div className="space-y-3 pt-4">
            <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 block">Social Ecosystem</span>
            <div className="grid grid-cols-3 gap-3">
              <a
                href={PORTFOLIO_DATA.profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-zinc-950 border border-white/10 hover:border-white text-center flex flex-col items-center gap-2 group transition-all"
              >
                <GithubIcon className="w-5 h-5 text-zinc-400 group-hover:text-white group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-mono text-zinc-400">GitHub</span>
              </a>
              <a
                href={PORTFOLIO_DATA.profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-zinc-950 border border-white/10 hover:border-white text-center flex flex-col items-center gap-2 group transition-all"
              >
                <LinkedinIcon className="w-5 h-5 text-zinc-400 group-hover:text-white group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-mono text-zinc-400">LinkedIn</span>
              </a>
              <a
                href={PORTFOLIO_DATA.profile.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-zinc-950 border border-white/10 hover:border-white text-center flex flex-col items-center gap-2 group transition-all"
              >
                <TwitterIcon className="w-5 h-5 text-zinc-400 group-hover:text-white group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-mono text-zinc-400">Twitter/X</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Minimal Contact Form */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-zinc-950 border border-white/15 shadow-2xl space-y-6"
          >
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-400">
              <Sparkles className="w-4 h-4 text-[var(--accent-color)]" />
              <span>SEND A DIRECT MESSAGE</span>
            </div>

            {formSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 rounded-2xl bg-[var(--accent-color)]/10 border border-[var(--accent-color)] text-center space-y-3"
              >
                <div className="w-12 h-12 rounded-full bg-[var(--accent-color)] text-black mx-auto flex items-center justify-center font-bold text-xl">
                  ✓
                </div>
                <h3 className="font-bold text-white text-lg">Message Transmitted</h3>
                <p className="text-xs text-zinc-300 font-mono">
                  Thank you for reaching out. I will respond to your inquiry within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/10 focus:border-[var(--accent-color)] text-white text-sm outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. sarah@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/10 focus:border-[var(--accent-color)] text-white text-sm outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block">
                    Inquiry Scope
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/10 focus:border-[var(--accent-color)] text-white text-sm outline-none transition-colors font-mono"
                  >
                    <option value="AI & Full Stack Inquiry">AI Architecture & Full Stack Project</option>
                    <option value="Advisory / Contracting">Technical Advisory / Contract</option>
                    <option value="Speaking / Keynote">Speaking & Research Presentation</option>
                    <option value="General Conversation">General Networking</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block">
                    Project Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Briefly describe your objectives, timeline, and tech stack..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/10 focus:border-[var(--accent-color)] text-white text-sm outline-none transition-colors resize-none"
                  />
                </div>

                <MagneticButton strength={0.2} className="w-full">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[var(--accent-color)] text-black font-extrabold uppercase tracking-wider text-xs hover:bg-white transition-all flex items-center justify-center gap-2 shadow-[0_0_25px_var(--accent-glow)]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Dispatch Message</span>
                  </button>
                </MagneticButton>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      {/* Resume Document Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
};
