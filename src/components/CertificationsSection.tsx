import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const CertificationsSection: React.FC = () => {
  const certs = PORTFOLIO_DATA.certifications;

  return (
    <section id="certifications" className="py-24 px-4 md:px-8 max-w-7xl mx-auto border-t border-white/10 relative">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <span className="text-xs uppercase font-mono tracking-widest text-[var(--accent-color)] mb-2 block">
            // 05. VERIFIED CREDENTIALS
          </span>
          <h2 className="editorial-subtitle text-white">CERTIFICATIONS & ACCREDITATIONS</h2>
        </div>
      </div>

      {/* Grid of Certification Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {certs.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="interactive-card bg-zinc-950 border border-white/10 hover:border-[var(--accent-color)] rounded-3xl p-6 shadow-xl hover:shadow-[0_0_25px_var(--accent-glow)] transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                  <Award className="w-5 h-5 text-[var(--accent-color)]" />
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-400">
                  {cert.badge}
                </span>
              </div>

              <h3 className="font-bold text-white text-base leading-snug mb-2 group-hover:text-[var(--accent-color)] transition-colors">
                {cert.title}
              </h3>
              <p className="text-xs font-mono text-zinc-400 mb-4">{cert.issuer} • {cert.date}</p>

              <div className="space-y-1.5 border-t border-white/5 pt-4">
                {cert.skillsCovered.map((skill) => (
                  <div key={skill} className="flex items-center gap-2 text-xs text-zinc-400">
                    <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-color)]" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 mt-6">
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
              >
                <span>Verify Credential</span>
                <ExternalLink className="w-3.5 h-3.5 text-[var(--accent-color)]" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
