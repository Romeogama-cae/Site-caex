import React from 'react';
import {
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import {
  CAEX_TIMELINE,
  LOGO_DARK_THEME_SRC,
  LOGO_LIGHT_THEME_SRC,
  buildWhatsAppUrl,
} from '../data/caexData';
import { ThemeMode } from './Navbar';

interface HeroProps {
  theme: ThemeMode;
  onScrollToSection: (sectionId: string) => void;
}

const HERO_IMAGE_SRC = '/assets/aistudio/1797508775306_eddb641a.jpg';
const PHASE_1_LOGO_SRC =
  '/assets/aistudio/BackgroundEraser_20261217_141102731_a4cfa1d3.png';
const PHASE_2_LOGO_SRC =
  '/assets/aistudio/BackgroundEraser_20261217_140737594_318c41b9.png';
const PHASE_3_LOGO_SRC =
  '/assets/aistudio/BackgroundEraser_20260201_180837258_829cac68.png';

const TIMELINE_LOGOS: Record<string, string> = {
  'phase-1': PHASE_1_LOGO_SRC,
  'phase-2': PHASE_2_LOGO_SRC,
  'phase-3': PHASE_3_LOGO_SRC,
};

export const Hero: React.FC<HeroProps> = ({ theme, onScrollToSection }) => {
  return (
    <section id="accueil" className="w-full pt-0 pb-4 sm:pb-6">
      {/* Grand Hero pleine largeur sans arrondi inférieur, relié au pont de navigation sombre */}
      <div className="relative w-full bg-gradient-to-b from-[#07076B] via-[#050948] to-[#04083C] text-white overflow-hidden min-h-[320px] sm:min-h-[400px] lg:min-h-[500px] flex items-center">
        {/* Subtle ambient radial glow matching CAEX rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'radial-gradient(circle at 76% 52%, rgba(11, 18, 168, 0.45), transparent 55%)',
          }}
        />

        {/* Integrated portrait placed BESIDE the text across all viewports */}
        <div
          className="absolute inset-y-0 right-0 w-[56%] sm:w-[58%] lg:w-[60%] pointer-events-none"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 18%, black 38%, black 92%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 18%, black 38%, black 92%, transparent 100%)',
          }}
        >
          <div
            className="w-full h-full"
            style={{
              maskImage:
                'linear-gradient(to bottom, transparent 0%, black 14%, black 100%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, black 14%, black 100%)',
            }}
          >
            <img
              src={HERO_IMAGE_SRC}
              alt="Représentante CAEX devant les anneaux Cap d'Excellence"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[78%_14%] sm:object-[82%_14%] lg:object-[85%_16%]"
            />
          </div>
        </div>

        {/* Left-to-right scrim ensuring crisp text contrast on all screen sizes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[68%] sm:w-[62%] bg-gradient-to-r from-[#060856] via-[#050948]/85 to-transparent"
        />

        {/* Hero Text Content aligned with site container beside the photo */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-12 items-center">
          <div className="col-span-7 sm:col-span-7 lg:col-span-7 pr-2 py-8 sm:py-12 lg:py-20">
            <h1
              className="font-display font-extrabold tracking-tight text-white leading-[1.08] mb-3 sm:mb-5 max-w-xl"
              style={{
                fontSize: 'clamp(1.35rem, 4vw, 3.65rem)',
                textWrap: 'balance',
              }}
            >
              L&apos;excellence au service de{' '}
              <span className="text-[#FF9F1C]">votre avenir</span>
            </h1>

            <p className="text-xs sm:text-base lg:text-lg text-white/85 leading-relaxed max-w-lg mb-5 sm:mb-8">
              Des solutions numériques pour les PME et les organisations, à
              Kinshasa.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
              <button
                type="button"
                onClick={() => onScrollToSection('solutions')}
                className="inline-flex items-center justify-center gap-2 min-h-[42px] sm:min-h-[48px] px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-[#FF9F1C] hover:bg-[#f09212] text-[#07076B] font-bold text-xs sm:text-base transition-transform duration-150 active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Découvrir nos solutions</span>
                <ArrowRight
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
                  aria-hidden="true"
                />
              </button>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[42px] sm:min-h-[48px] px-4 sm:px-5 py-2 sm:py-3 rounded-full bg-white/10 hover:bg-white/16 border border-white/25 text-white font-semibold text-xs sm:text-base transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9F1C]"
              >
                <MessageCircle
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FF9F1C] shrink-0"
                  aria-hidden="true"
                />
                <span>Nous écrire</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* LIGNE DU TEMPS CAEX : bandeau pleine largeur en fond uni avec contenu centré */}
      <div className="w-full bg-[#F3F4F8] dark:bg-[#050520] border-y border-[#07076B]/10 dark:border-white/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 sm:mb-10">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#0B12A8] dark:text-[#FF9F1C] mb-1.5">
              Évolution de notre identité
            </p>
            <h2
              className="font-display font-extrabold text-2xl sm:text-3xl text-[#07076B] dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Ligne du temps CAEX
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-black dark:text-white/75 tabular-nums">
            Novembre 2024 — Aujourd&apos;hui
          </p>
        </div>

        <div className="relative space-y-5 sm:space-y-6">
          {/* Continuous vertical connector line */}
          <div
            aria-hidden="true"
            className="absolute left-7 sm:left-8 top-7 bottom-7 w-px bg-[#07076B]/15 dark:bg-white/20"
          />

          {CAEX_TIMELINE.map((item) => {
            const isCurrent = item.id === 'phase-4';

            return (
              <div
                key={item.id}
                className="relative flex items-start gap-4 sm:gap-6"
              >
                {/* Milestone Node: uniform size with theme-adaptive background */}
                <div
                  className={`relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white dark:bg-[#000012] p-1.5 flex items-center justify-center shrink-0 border shadow-sm transition-colors ${
                    isCurrent
                      ? 'border-[#FF9F1C]'
                      : 'border-[#07076B]/15 dark:border-white/25'
                  }`}
                >
                  <img
                    src={
                      isCurrent
                        ? theme === 'dark'
                          ? LOGO_DARK_THEME_SRC
                          : LOGO_LIGHT_THEME_SRC
                        : TIMELINE_LOGOS[item.id]
                    }
                    alt={`Logo CAEX — ${item.title}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Milestone Card */}
                <div
                  className={`flex-1 rounded-2xl p-5 sm:p-6 border transition-transform duration-200 hover:-translate-y-0.5 ${
                    isCurrent
                      ? 'bg-white dark:bg-[#09092E] border-[#FF9F1C]/60 dark:border-[#FF9F1C]/50 shadow-sm'
                      : 'bg-white/85 dark:bg-[#070726] border-[#07076B]/10 dark:border-white/12'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#0B12A8] dark:text-[#FF9F1C] tabular-nums mb-1.5">
                    <span>{item.step}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.period}</span>
                  </div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#07076B] dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-black dark:text-white/85 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        </div>
      </div>
    </section>
  );
};
