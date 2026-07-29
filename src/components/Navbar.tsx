import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, MousePointer, ShieldCheck } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  accent: string;
  setAccent: (accent: 'cyan' | 'mint' | 'purple' | 'monochrome') => void;
  customCursorEnabled: boolean;
  setCustomCursorEnabled: (enabled: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  accent,
  setAccent,
  customCursorEnabled,
  setCustomCursorEnabled,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Articles', href: '#articles' },
    { name: 'Contact', href: '#contact' },
  ];

  const accents: { id: 'cyan' | 'mint' | 'purple' | 'monochrome'; label: string; color: string }[] = [
    { id: 'cyan', label: 'Cyber Cyan', color: '#00E5FF' },
    { id: 'mint', label: 'Neon Mint', color: '#7CFFB2' },
    { id: 'purple', label: 'Vivid Purple', color: '#9D4EDD' },
    { id: 'monochrome', label: 'Monochrome', color: '#FFFFFF' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Auto-hide behavior
      if (currentScrollY > 100) {
        if (currentScrollY > lastScrollY && !mobileMenuOpen) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);

      // Section highlight
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'articles', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, mobileMenuOpen]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className="fixed top-0 left-0 right-0 z-[1000] px-4 md:px-8 py-4 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto bg-black/70 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <span className="font-extrabold text-xl tracking-tighter text-white group-hover:text-[var(--accent-color)] transition-colors">
            CS<span className="text-[var(--accent-color)]">.</span>
          </span>
          <span className="hidden sm:inline-block text-xs uppercase tracking-widest text-zinc-500 font-mono pl-2 border-l border-white/10">
            AI & Full Stack
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/5">
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-1.5 text-xs uppercase tracking-widest font-semibold transition-colors rounded-full ${
                  isActive ? 'text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavTab"
                    className="absolute inset-0 bg-[var(--accent-color)] rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right Tools: Accent Switcher & Custom Cursor Toggle */}
        <div className="flex items-center gap-3">
          {/* Accent Color Palette Selector */}
          <div className="relative">
            <MagneticButton strength={0.2}>
              <button
                onClick={() => setPaletteOpen(!paletteOpen)}
                className="p-2 rounded-full bg-zinc-900 border border-white/10 text-zinc-300 hover:text-white hover:border-white/30 transition-all flex items-center gap-1 text-xs"
                title="Customize Accent Color"
                aria-label="Customize Accent Color"
              >
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent-color)]" />
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--accent-color)' }} />
              </button>
            </MagneticButton>

            {/* Accent Dropdown */}
            <AnimatePresence>
              {paletteOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-3 w-48 bg-zinc-950 border border-white/15 rounded-2xl p-2 shadow-2xl z-[1100]"
                >
                  <div className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 px-3 py-1 mb-1 border-b border-white/10">
                    Select Accent
                  </div>
                  {accents.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setAccent(item.id);
                        setPaletteOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-xl transition-colors ${
                        accent === item.id ? 'bg-white/10 text-white font-semibold' : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundColor: item.color }} />
                        {item.label}
                      </span>
                      {accent === item.id && <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-color)]" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Cursor Toggle Button */}
          <MagneticButton strength={0.2}>
            <button
              onClick={() => setCustomCursorEnabled(!customCursorEnabled)}
              className={`p-2 rounded-full border text-xs transition-all flex items-center justify-center ${
                customCursorEnabled
                  ? 'bg-white/10 border-[var(--accent-color)] text-white'
                  : 'bg-zinc-900 border-white/10 text-zinc-500 hover:text-zinc-300'
              }`}
              title="Toggle Custom Cursor"
              aria-label="Toggle Custom Cursor"
            >
              <MousePointer className="w-3.5 h-3.5" />
            </button>
          </MagneticButton>

          {/* CTA Hire Me button */}
          <a
            href="#contact"
            className="hidden lg:inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-white text-black hover:bg-[var(--accent-color)] transition-all transform hover:scale-105"
          >
            Let's Talk
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full bg-zinc-900 border border-white/10 text-white"
            aria-label="Open navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-3 max-w-7xl mx-auto pointer-events-auto bg-zinc-950/95 backdrop-blur-2xl border border-white/15 rounded-3xl p-6 shadow-2xl"
          >
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-semibold text-zinc-300 hover:text-[var(--accent-color)] py-2 border-b border-white/5 flex items-center justify-between"
                >
                  {link.name}
                  <span className="text-xs font-mono text-zinc-600">→</span>
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 w-full text-center py-3 rounded-full bg-[var(--accent-color)] text-black font-bold uppercase tracking-wider text-xs"
              >
                Get In Touch
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
