import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X, ArrowRight } from 'lucide-react';
import {
  LOGO_DARK_THEME_SRC,
  LOGO_LIGHT_THEME_SRC,
  buildWhatsAppUrl,
} from '../data/caexData';

export type PageView = 'home' | 'about';
export type ThemeMode = 'light' | 'dark';

interface NavbarProps {
  currentPage: PageView;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  theme,
  onToggleTheme,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: PageView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  const navItems: { label: string; page: PageView; sectionId?: string }[] = [
    { label: 'Accueil', page: 'home', sectionId: 'accueil' },
    { label: 'À propos', page: 'about' },
    { label: 'Solutions', page: 'home', sectionId: 'solutions' },
    { label: 'Annonces', page: 'home', sectionId: 'annonces' },
    { label: 'Contact', page: 'home', sectionId: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 w-full bg-white/95 dark:bg-[#000012]/95 backdrop-blur-md transition-all duration-200 ${
        isScrolled
          ? 'border-b border-[#07076B]/10 dark:border-white/12 shadow-[0_6px_24px_rgba(7,7,107,0.08)] dark:shadow-[0_6px_24px_rgba(0,0,0,0.45)]'
          : 'border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-3 md:pt-4 flex items-center justify-between gap-4">
        {/* Zone 1: Brand mark with official logo */}
        <button
          type="button"
          onClick={() => handleNavClick('home', 'accueil')}
          className="flex items-center pb-2 md:pb-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9F1C] rounded-lg"
          aria-label="CAEX — Retour à l'accueil"
        >
          <span className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center shrink-0">
            <img
              src={theme === 'dark' ? LOGO_DARK_THEME_SRC : LOGO_LIGHT_THEME_SRC}
              alt="Logo officiel CAEX"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain scale-110"
            />
          </span>
        </button>

        {/* Zone 2: Dark centered navigation bridge seamlessly joined to the hero */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex relative items-center gap-6 lg:gap-8 bg-[#07076B] text-white px-7 lg:px-9 h-14 rounded-t-3xl self-end shrink-0"
        >
          {/* Left concave fillet */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="pointer-events-none absolute -left-6 bottom-0 w-6 h-6 fill-[#07076B]"
          >
            <path d="M24 0V24H0C13.255 24 24 13.255 24 0Z" />
          </svg>

          {navItems.map((item) => {
            const isActive =
              item.page === 'about'
                ? currentPage === 'about'
                : currentPage === 'home' && item.sectionId === 'accueil';

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.page, item.sectionId)}
                className={`text-sm font-semibold whitespace-nowrap shrink-0 py-1 transition-colors duration-150 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF9F1C] ${
                  isActive
                    ? 'border-[#FF9F1C] text-white'
                    : 'border-transparent text-white/75 hover:text-white hover:border-white/40'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          {/* Right concave fillet */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="pointer-events-none absolute -right-6 bottom-0 w-6 h-6 fill-[#07076B]"
          >
            <path d="M0 0V24H24C10.745 24 0 13.255 0 0Z" />
          </svg>
        </nav>

        {/* Zone 3: Visible Theme Toggle + WhatsApp Pill CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5 pb-2 md:pb-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'light'
                ? 'Passer au thème bleu marin'
                : 'Passer au thème blanc'
            }
            title={
              theme === 'light'
                ? 'Activer le thème bleu marin'
                : 'Activer le thème blanc'
            }
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-full text-xs font-semibold border border-[#07076B]/15 dark:border-white/20 bg-[#F3F4F8] dark:bg-[#07076B] text-[#07076B] dark:text-white hover:border-[#FF9F1C] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9F1C]"
          >
            {theme === 'light' ? (
              <>
                <Moon className="w-4 h-4 text-[#0B12A8]" aria-hidden="true" />
                <span className="hidden sm:inline">Bleu marin</span>
              </>
            ) : (
              <>
                <Sun className="w-4 h-4 text-[#FF9F1C]" aria-hidden="true" />
                <span className="hidden sm:inline">Blanc</span>
              </>
            )}
          </button>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full bg-[#FF9F1C] hover:bg-[#f09212] text-[#07076B] font-bold text-sm transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07076B] dark:focus-visible:outline-white"
          >
            <span>WhatsApp</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#07076B]/15 dark:border-white/20 text-[#07076B] dark:text-white hover:bg-[#F3F4F8] dark:hover:bg-[#09092E] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#07076B]/10 dark:border-white/10 bg-white dark:bg-[#000012] px-4 py-4 space-y-2">
          <nav aria-label="Navigation mobile" className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const isActive =
                item.page === 'about'
                  ? currentPage === 'about'
                  : currentPage === 'home' && item.sectionId === 'accueil';
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.page, item.sectionId)}
                  className={`w-full text-left px-3.5 py-3 rounded-xl text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#F3F4F8] dark:bg-[#09092E] text-[#07076B] dark:text-[#FF9F1C]'
                      : 'text-[#07076B]/85 dark:text-white/85 hover:bg-[#F3F4F8] dark:hover:bg-[#09092E]/80'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="pt-2 border-t border-[#07076B]/10 dark:border-white/10">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-3 rounded-full bg-[#FF9F1C] text-[#07076B] font-bold text-sm"
            >
              <span>WhatsApp</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
