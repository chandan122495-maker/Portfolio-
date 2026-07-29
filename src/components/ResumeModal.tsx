import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, Briefcase, GraduationCap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    // Launch celebratory confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#00E5FF', '#7CFFB2', '#FFFFFF'],
    });

    // Trigger download of placeholder text/PDF
    const element = document.createElement('a');
    const file = new Blob([
      `==================================================\n` +
      `CHANDAN S - AI ENGINEER & FULL STACK DEVELOPER\n` +
      `Email: ${PORTFOLIO_DATA.profile.email}\n` +
      `Location: ${PORTFOLIO_DATA.profile.location}\n` +
      `==================================================\n\n` +
      `SUMMARY:\n${PORTFOLIO_DATA.profile.bioShort}\n\n` +
      `EXPERIENCE:\n` +
      PORTFOLIO_DATA.experience.map(e => `- ${e.role} at ${e.company} (${e.period})\n  Impact: ${e.metrics}`).join('\n') +
      `\n\nSKILLS:\n` +
      PORTFOLIO_DATA.skills.map(s => `${s.category}: ${s.skills.map(sk => sk.name).join(', ')}`).join('\n')
    ], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = "Chandan_S_Resume_2026.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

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
          {/* Top Bar */}
          <div className="flex items-center justify-between p-6 border-b border-white/10 bg-zinc-900/60 sticky top-0 backdrop-blur-md z-20">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-[var(--accent-color)]" />
              <h3 className="font-bold text-white text-base">RESUME PREVIEW // CHANDAN S</h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content Body */}
          <div className="p-6 md:p-10 overflow-y-auto space-y-8 font-sans">
            {/* Header Info */}
            <div className="border-b border-white/10 pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-white tracking-tight">{PORTFOLIO_DATA.profile.name}</h1>
                <p className="text-zinc-400 text-sm font-mono mt-1">AI Architect • Full Stack Software Engineer</p>
              </div>
              <div className="text-xs font-mono text-zinc-400 space-y-1">
                <p>{PORTFOLIO_DATA.profile.email}</p>
                <p>{PORTFOLIO_DATA.profile.location}</p>
              </div>
            </div>

            {/* Experience Section */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase font-mono tracking-widest text-[var(--accent-color)] flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                <span>Work Experience</span>
              </h4>
              <div className="space-y-4">
                {PORTFOLIO_DATA.experience.map((exp) => (
                  <div key={exp.id} className="p-4 rounded-xl bg-zinc-900/40 border border-white/5 space-y-2">
                    <div className="flex justify-between items-start">
                      <h5 className="font-bold text-white text-sm">{exp.role} — <span className="text-zinc-400 font-normal">{exp.company}</span></h5>
                      <span className="text-xs font-mono text-zinc-500">{exp.period}</span>
                    </div>
                    <p className="text-xs text-zinc-400 font-light">{exp.description[0]}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Credentials */}
            <div className="space-y-4 border-t border-white/10 pt-6">
              <h4 className="text-xs uppercase font-mono tracking-widest text-[var(--accent-color)] flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                <span>Education & Certifications</span>
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PORTFOLIO_DATA.profile.education.map((edu) => (
                  <div key={edu.degree} className="p-4 rounded-xl bg-zinc-900/40 border border-white/5">
                    <h5 className="font-bold text-white text-xs">{edu.degree}</h5>
                    <p className="text-[11px] font-mono text-zinc-400 mt-1">{edu.school} • {edu.year}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Action */}
          <div className="p-6 border-t border-white/10 bg-zinc-900/80 flex items-center justify-between sticky bottom-0 backdrop-blur-md">
            <span className="text-xs font-mono text-zinc-400">PDF / TXT Format</span>
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--accent-color)] text-black font-bold uppercase text-xs tracking-wider hover:bg-white transition-all shadow-[0_0_20px_var(--accent-glow)]"
            >
              <Download className="w-4 h-4" />
              <span>Download Official Resume</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
