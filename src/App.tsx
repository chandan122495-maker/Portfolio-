import React, { useState, useEffect } from 'react';
import { ScrollProgress } from './components/ScrollProgress';
import { CustomCursor } from './components/CustomCursor';
import { BackgroundEffects } from './components/BackgroundEffects';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ArticlesSection } from './components/ArticlesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [accent, setAccent] = useState<'cyan' | 'mint' | 'purple' | 'monochrome'>('cyan');
  const [customCursorEnabled, setCustomCursorEnabled] = useState(true);

  // Apply accent attribute to root element
  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
  }, [accent]);

  // Toggle body class for custom cursor hide/show
  useEffect(() => {
    if (customCursorEnabled) {
      document.body.classList.add('custom-cursor-enabled');
    } else {
      document.body.classList.remove('custom-cursor-enabled');
    }
  }, [customCursorEnabled]);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-[var(--accent-color)] selection:text-black font-sans antialiased overflow-x-hidden">
      {/* Top Scroll Depth Line */}
      <ScrollProgress />

      {/* Smooth Magnetic Custom Cursor */}
      <CustomCursor enabled={customCursorEnabled} />

      {/* Interactive Grid & Canvas Particle Mesh */}
      <BackgroundEffects />

      {/* Auto-Hiding Navigation Header */}
      <Navbar
        accent={accent}
        setAccent={setAccent}
        customCursorEnabled={customCursorEnabled}
        setCustomCursorEnabled={setCustomCursorEnabled}
      />

      {/* Main Content Flow */}
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <CertificationsSection />
        <ArticlesSection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      {/* Minimal Editorial Footer */}
      <Footer />
    </div>
  );
};

export default App;
