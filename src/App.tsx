import { useEffect, useState } from 'react';
import { AboutBanner } from './components/AboutBanner';
import { AboutPage } from './components/AboutPage';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HomeSections } from './components/HomeSections';
import { Navbar, PageView, ThemeMode } from './components/Navbar';
import { SolutionModal } from './components/SolutionModal';
import { SolutionItem } from './data/caexData';

const THEME_STORAGE_KEY = 'caex-theme-mode';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [aboutVisitKey, setAboutVisitKey] = useState(0);
  const [activeSolution, setActiveSolution] = useState<SolutionItem | null>(
    null
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigate = (page: PageView, sectionId?: string) => {
    if (page === 'about') {
      setCurrentPage('about');
      setAboutVisitKey((prev) => prev + 1);
      window.scrollTo(0, 0);
      return;
    }

    if (currentPage !== 'home') {
      setCurrentPage('home');
      if (sectionId && sectionId !== 'accueil') {
        window.setTimeout(() => scrollToSection(sectionId), 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (sectionId && sectionId !== 'accueil') {
      scrollToSection(sectionId);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#000012] text-black dark:text-white transition-colors duration-200">
      <Navbar
        currentPage={currentPage}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={handleNavigate}
      />

      <main className="flex-1 pt-[76px] sm:pt-[84px] md:pt-[92px]">
        {currentPage === 'home' ? (
          <>
            <Hero theme={theme} onScrollToSection={scrollToSection} />
            <AboutBanner onOpenAbout={() => handleNavigate('about')} />
            <HomeSections onSelectSolution={setActiveSolution} />
          </>
        ) : (
          <AboutPage
            key={aboutVisitKey}
            theme={theme}
            onBackHome={() => handleNavigate('home', 'accueil')}
          />
        )}
      </main>

      <Footer theme={theme} onNavigate={handleNavigate} />

      <SolutionModal
        solution={activeSolution}
        onClose={() => setActiveSolution(null)}
      />
    </div>
  );
}
