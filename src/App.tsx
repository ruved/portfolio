import { useCallback, useEffect, useState } from 'react';
import {
  ArchitectureExplorer,
  type SystemTab,
} from './components/ArchitectureExplorer';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ResumeModal } from './components/ResumeModal';
import { SkillsAndPrinciples } from './components/SkillsAndPrinciples';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSystemTab, setActiveSystemTab] = useState<SystemTab>('aegisflow');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleJumpToSystem = useCallback((tab: SystemTab) => {
    setActiveSystemTab(tab);
    document
      .getElementById('architecture')
      ?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-900 transition-colors dark:bg-[#050608] dark:text-zinc-100">
      <div className="no-print">
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCommandPalette={() => setPaletteOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />
        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <ArchitectureExplorer
            activeTab={activeSystemTab}
            onSelectTab={setActiveSystemTab}
          />
          <ExperienceTimeline />
          <SkillsAndPrinciples />
          <ContactSection onOpenResume={() => setResumeOpen(true)} />
        </main>
        <Footer />
      </div>

      <CommandPalette
        open={paletteOpen}
        theme={theme}
        onClose={() => setPaletteOpen(false)}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
        onJumpToSystem={handleJumpToSystem}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
