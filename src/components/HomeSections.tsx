import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileCheck,
  Globe,
  MessageCircle,
  Rocket,
} from 'lucide-react';
import {
  AGENTS_IA_BG_SRC,
  AGENTS_IA_LOGO_SRC,
  ANNOUNCEMENTS,
  CONTACT_ADVISOR_SRC,
  EDU_DESIGN_IMAGE_SRC,
  FAQ_ITEMS,
  FAQ_ROBOT_SRC,
  OPTIMUS_BG_HEAD_SRC,
  OPTIMUS_LOGO_SRC,
  PROCESS_STEPS,
  SITES_WEB_BG_SRC,
  SOLUTIONS,
  SolutionItem,
  buildWhatsAppUrl,
} from '../data/caexData';
import { useReveal } from '../hooks/useReveal';
import { SolutionIcon } from './SolutionVisual';
import eduDesignBgImg from '../assets/images/edu_design_banner_1797589569282.jpg';

interface HomeSectionsProps {
  onSelectSolution: (solution: SolutionItem) => void;
}

export const HomeSections: React.FC<HomeSectionsProps> = ({
  onSelectSolution,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [activeAnnouncement, setActiveAnnouncement] = useState(0);
  const [isAnnouncementPaused, setIsAnnouncementPaused] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [isStepPaused, setIsStepPaused] = useState(false);

  const solReveal = useReveal<HTMLElement>();
  const annReveal = useReveal<HTMLElement>();
  const procReveal = useReveal<HTMLElement>();
  const faqReveal = useReveal<HTMLElement>();
  const ctaReveal = useReveal<HTMLElement>();

  useEffect(() => {
    if (isAnnouncementPaused || ANNOUNCEMENTS.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveAnnouncement((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isAnnouncementPaused]);

  useEffect(() => {
    if (isStepPaused || PROCESS_STEPS.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [isStepPaused]);

  const goToPrevAnnouncement = () => {
    setActiveAnnouncement(
      (prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length
    );
  };

  const goToNextAnnouncement = () => {
    setActiveAnnouncement((prev) => (prev + 1) % ANNOUNCEMENTS.length);
  };

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* 4. Solutions */}
      <section
        id="solutions"
        ref={solReveal.ref}
        className={`w-full py-10 sm:py-14 reveal-section ${
          solReveal.isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#0B12A8] dark:text-[#FF9F1C] mb-1.5">
              Solutions numériques
            </p>
            <h2
              className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#07076B] dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Des outils adaptés à chaque étape
            </h2>
          </div>
          <p className="text-sm text-black dark:text-white/75 max-w-md">
            Cliquez sur une solution pour afficher ses détails complets et
            échanger directement sur WhatsApp.
          </p>
        </div>

        <div className="w-full space-y-4 sm:space-y-5">
          {SOLUTIONS.map((sol) => {
            if (sol.id === 'optimus') {
              return (
                <button
                  key={sol.id}
                  type="button"
                  onClick={() => onSelectSolution(sol)}
                  className="group relative w-full block text-left overflow-hidden bg-gradient-to-br from-[#07076B] via-[#091093] to-[#0B12A8] text-white border-y border-white/15 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9F1C]"
                >
                  {/* Warm radial glow + half robot head watermark touching the bottom edge on the right */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle at 20% 60%, rgba(255, 159, 28, 0.2), transparent 44%), radial-gradient(circle at 92% 55%, rgba(255, 255, 255, 0.1), transparent 46%)',
                    }}
                  />
                  <img
                    src={OPTIMUS_BG_HEAD_SRC}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute bottom-0 right-0 translate-x-1/2 translate-y-[5.6%] h-[86%] sm:h-[104%] w-auto object-contain opacity-[0.16] sm:opacity-[0.22]"
                  />

                  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-11 pb-0">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
                      {/* Sitting robot touching the bottom of the banner */}
                      <div className="order-2 lg:order-1 lg:col-span-4 flex justify-center lg:justify-start self-end">
                        <div className="relative flex items-end justify-center">
                          <div
                            aria-hidden="true"
                            className="absolute inset-4 rounded-full bg-white/15 blur-2xl"
                          />
                          <img
                            src={OPTIMUS_LOGO_SRC}
                            alt="Logo Optimus CAEX"
                            className="relative w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 object-contain object-bottom translate-y-[5.5%] origin-bottom drop-shadow-[0_14px_26px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                      </div>

                      {/* Content on the right */}
                      <div className="order-1 lg:order-2 lg:col-span-8 pb-2 lg:pb-11 self-center">
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                          <span className="text-xs sm:text-sm font-semibold text-[#FF9F1C]">
                            {sol.category}
                          </span>
                          {sol.status && (
                            <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold bg-[#FF9F1C] text-[#07076B] whitespace-nowrap shrink-0">
                              {sol.status}
                            </span>
                          )}
                        </div>

                        <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white mb-3">
                          {sol.title}
                        </h3>

                        <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl mb-6">
                          {sol.summary}
                        </p>

                        <div className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 rounded-xl bg-[#FF9F1C] group-hover:bg-[#f09212] text-[#07076B] text-sm font-bold transition-all duration-150 group-active:scale-[0.98] shrink-0">
                          <span>Ouvrir la fiche</span>
                          <ArrowUpRight
                            className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              );
            }

            if (sol.id === 'agents-ia') {
              return (
                <button
                  key={sol.id}
                  type="button"
                  onClick={() => onSelectSolution(sol)}
                  className="group relative w-full text-left overflow-hidden bg-[#020E2E] text-white border-y border-white/15 min-h-[290px] sm:min-h-[340px] lg:min-h-[390px] flex items-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9F1C]"
                >
                  {/* Full-bleed AI & datacenter automation background image */}
                  <img
                    src={AGENTS_IA_BG_SRC}
                    alt="Infrastructure numérique et robot d'intelligence artificielle CAEX"
                    className="pointer-events-none absolute inset-0 w-full h-full object-cover object-[70%_35%] sm:object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  />

                  {/* Left-to-right dark gradient scrim ensuring crisp text readability */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#020B2B]/95 via-[#031444]/82 to-[#04184E]/25"
                  />

                  <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-11">
                    <div className="max-w-xl">
                      <div className="flex items-center gap-3.5 mb-4">
                        <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border border-white/25 overflow-hidden shadow-sm shrink-0">
                          <img
                            src={AGENTS_IA_LOGO_SRC}
                            alt="Logo Agents IA et automatisation CAEX"
                            className="w-full h-full object-cover object-[48%_28%] transition-transform duration-200 group-hover:scale-105"
                          />
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-[#FF9F1C]">
                          {sol.category}
                        </span>
                      </div>

                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white leading-tight mb-3">
                        {sol.title}
                      </h3>

                      <p className="text-sm sm:text-base text-white/90 leading-relaxed mb-6">
                        {sol.summary}
                      </p>

                      <div className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 rounded-xl bg-[#FF9F1C] group-hover:bg-[#f09212] text-[#07076B] text-sm font-bold transition-all duration-150 group-active:scale-[0.98] shrink-0">
                        <span>Ouvrir la fiche</span>
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>
                </button>
              );
            }

            if (sol.id === 'sites-web') {
              return (
                <button
                  key={sol.id}
                  type="button"
                  onClick={() => onSelectSolution(sol)}
                  className="group relative w-full text-left overflow-hidden bg-[#021240] text-white border-y border-white/15 min-h-[300px] sm:min-h-[360px] lg:min-h-[410px] flex items-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9F1C]"
                >
                  {/* Full-bleed background visual anchored on the right with the CAEX representative */}
                  <div
                    className="absolute inset-y-0 right-0 w-[68%] sm:w-[74%] lg:w-full pointer-events-none"
                    style={{
                      maskImage:
                        'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 16%, black 34%, black 100%)',
                      WebkitMaskImage:
                        'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 16%, black 34%, black 100%)',
                    }}
                  >
                    <img
                      src={SITES_WEB_BG_SRC}
                      alt="Représentante CAEX présentant la création de sites web"
                      className="w-full h-full object-cover object-[76%_16%] sm:object-[78%_16%] lg:object-right transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>

                  {/* Left-to-right scrim preserving sharp text legibility beside the person */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-[68%] sm:w-[58%] lg:w-[50%] bg-gradient-to-r from-[#021040] via-[#021349]/90 to-transparent"
                  />

                  {/* Foreground texts placed beside the person across all viewports */}
                  <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-11 grid grid-cols-12 items-center">
                    <div className="col-span-7 sm:col-span-7 lg:col-span-6 pr-2">
                      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
                        <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-[#FF9F1C] shrink-0">
                          <Globe className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-[#FF9F1C]">
                          {sol.category}
                        </span>
                        {sol.status && (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-bold bg-white/15 text-white border border-white/25 whitespace-nowrap shrink-0">
                            {sol.status}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display font-extrabold text-xl sm:text-3xl lg:text-4xl text-white leading-tight mb-2.5 sm:mb-3">
                        {sol.title}
                      </h3>

                      <p className="text-xs sm:text-base text-white/90 leading-relaxed max-w-lg mb-6">
                        {sol.summary}
                      </p>

                      <div className="inline-flex items-center gap-2 min-h-[40px] sm:min-h-[44px] px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-[#FF9F1C] group-hover:bg-[#f09212] text-[#07076B] text-xs sm:text-sm font-bold transition-all duration-150 group-active:scale-[0.98] shrink-0">
                        <span>Ouvrir la fiche</span>
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>
                </button>
              );
            }

            if (sol.id === 'edu-design') {
              return (
                <button
                  key={sol.id}
                  type="button"
                  onClick={() => onSelectSolution(sol)}
                  className="group relative w-full text-left overflow-hidden bg-[#04094B] text-white border-y border-white/15 min-h-[300px] sm:min-h-[355px] lg:min-h-[395px] flex items-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9F1C]"
                >
                  {/* Modern education-sector royal blue background */}
                  <img
                    src={eduDesignBgImg}
                    alt="Environnement éducatif moderne et cartes scolaires intelligentes Edu-Design"
                    className="pointer-events-none absolute inset-0 w-full h-full object-cover object-[74%_25%] sm:object-right transition-transform duration-500 group-hover:scale-[1.02]"
                  />

                  {/* Smooth royal-blue left readability scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#04094B] via-[#07076B]/90 sm:via-[#07076B]/82 to-[#07076B]/50 sm:to-[#0B12A8]/20"
                  />

                  <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-11">
                    <div className="max-w-2xl">
                      <div className="flex flex-wrap items-center gap-3.5 mb-4">
                        <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white border border-white/25 overflow-hidden flex items-center justify-center shrink-0 shadow-sm">
                          <img
                            src={EDU_DESIGN_IMAGE_SRC}
                            alt=""
                            aria-hidden="true"
                            className="w-full h-full object-contain scale-110 transition-transform duration-200 group-hover:scale-115"
                          />
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-[#FF9F1C]">
                          {sol.category}
                        </span>
                      </div>

                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white leading-tight mb-3">
                        {sol.title}
                      </h3>

                      <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl mb-6">
                        {sol.summary}
                      </p>

                      {/* Yellow divider separating presentation from pricing & action */}
                      <div className="pt-5 border-t-2 border-[#FF9F1C] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                        {sol.pricing && (
                          <div className="grid grid-cols-3 gap-4 sm:gap-8">
                            {sol.pricing.map((tier) => (
                              <div key={tier.name}>
                                <div className="text-[11px] sm:text-xs font-semibold text-white/75">
                                  {tier.name}
                                </div>
                                <div className="font-display font-bold text-sm sm:text-lg text-white tabular-nums">
                                  {tier.price}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="inline-flex items-center self-start sm:self-auto gap-2 min-h-[42px] px-5 py-2.5 rounded-xl bg-[#FF9F1C] group-hover:bg-[#f09212] text-[#07076B] text-sm font-bold transition-all duration-150 group-active:scale-[0.98] shrink-0">
                          <span>Ouvrir la fiche</span>
                          <ArrowUpRight
                            className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              );
            }

            return (
              <button
                key={sol.id}
                type="button"
                onClick={() => onSelectSolution(sol)}
                className="group w-full block text-left bg-[#F8F9FC] dark:bg-[#09092E] hover:bg-[#F1F3FA] dark:hover:bg-[#0D0D3D] border-y border-[#07076B]/12 dark:border-white/12 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9F1C]"
              >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
                  <div className="flex items-start justify-between gap-4 mb-5">
                    {sol.id === 'edu-design' ? (
                      <span className="w-16 h-16 rounded-2xl bg-white border border-[#07076B]/10 dark:border-white/15 overflow-hidden flex items-center justify-center shrink-0 shadow-xs">
                        <img
                          src={EDU_DESIGN_IMAGE_SRC}
                          alt=""
                          aria-hidden="true"
                          className="w-full h-full object-contain scale-110 transition-transform duration-200 group-hover:scale-115"
                        />
                      </span>
                    ) : (
                      <span className="w-12 h-12 rounded-2xl bg-white dark:bg-[#0B12A8] border border-[#07076B]/10 dark:border-white/15 flex items-center justify-center text-[#0B12A8] dark:text-[#FF9F1C] group-hover:bg-[#FF9F1C] group-hover:text-[#07076B] transition-colors duration-200 shrink-0">
                        <SolutionIcon solutionId={sol.id} className="w-6 h-6" />
                      </span>
                    )}

                    {sol.status && (
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 ${
                          sol.status === 'Pilote'
                            ? 'bg-[#FF9F1C] text-[#07076B]'
                            : 'bg-white dark:bg-[#000012] text-[#07076B] dark:text-white/85 border border-[#07076B]/15 dark:border-white/15'
                        }`}
                      >
                        {sol.status}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl lg:text-3xl text-[#07076B] dark:text-white mb-2.5">
                    {sol.title}
                  </h3>

                  <p className="text-sm sm:text-base text-black dark:text-white/80 leading-relaxed max-w-3xl mb-6">
                    {sol.summary}
                  </p>

                  {/* Yellow divider separating presentation from pricing/modules/action */}
                  <div className="pt-5 border-t-2 border-[#FF9F1C] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                    {sol.pricing ? (
                      <div className="grid grid-cols-3 gap-4 sm:gap-8">
                        {sol.pricing.map((tier) => (
                          <div key={tier.name}>
                            <div className="text-[11px] sm:text-xs font-semibold text-black/75 dark:text-white/65">
                              {tier.name}
                            </div>
                            <div className="font-display font-bold text-sm sm:text-lg text-[#07076B] dark:text-white tabular-nums">
                              {tier.price}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : sol.modules ? (
                      <div className="text-xs sm:text-sm font-medium text-black dark:text-white/80">
                        Modules : {sol.modules.join(' · ')}
                      </div>
                    ) : (
                      <div />
                    )}

                    <div className="inline-flex items-center self-start sm:self-auto gap-2 min-h-[42px] px-5 py-2.5 rounded-xl bg-[#FF9F1C] group-hover:bg-[#f09212] text-[#07076B] text-sm font-bold transition-all duration-150 group-active:scale-[0.98] shrink-0">
                      <span>Ouvrir la fiche</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 5. Annonces (Diapositive pleine largeur 01 -> 02 -> 03) */}
      <section
        id="annonces"
        ref={annReveal.ref}
        className={`w-full py-10 sm:py-14 reveal-section ${
          annReveal.isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#0B12A8] dark:text-[#FF9F1C] mb-1.5">
              Actualités
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#07076B] dark:text-white">
              Annonces
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <span className="text-xs sm:text-sm font-bold text-[#07076B] dark:text-white/80 tabular-nums">
              0{activeAnnouncement + 1} / 0{ANNOUNCEMENTS.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goToPrevAnnouncement}
                aria-label="Annonce précédente"
                className="w-10 h-10 rounded-xl bg-white dark:bg-[#09092E] border border-[#07076B]/15 dark:border-white/15 flex items-center justify-center text-[#07076B] dark:text-white hover:border-[#FF9F1C] hover:text-[#FF9F1C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9F1C]"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goToNextAnnouncement}
                aria-label="Annonce suivante"
                className="w-10 h-10 rounded-xl bg-white dark:bg-[#09092E] border border-[#07076B]/15 dark:border-white/15 flex items-center justify-center text-[#07076B] dark:text-white hover:border-[#FF9F1C] hover:text-[#FF9F1C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9F1C]"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Diaporama des annonces CAEX"
          onMouseEnter={() => setIsAnnouncementPaused(true)}
          onMouseLeave={() => setIsAnnouncementPaused(false)}
          onFocus={() => setIsAnnouncementPaused(true)}
          onBlur={() => setIsAnnouncementPaused(false)}
          className="w-full bg-[#FAF8F4] dark:bg-[#141418] text-[#111827] dark:text-white border-y border-black/10 dark:border-white/12 overflow-hidden"
        >
          <div className="grid grid-cols-1 overflow-hidden">
            {ANNOUNCEMENTS.map((item, index) => {
              const isActive = index === activeAnnouncement;
              const isBefore = index < activeAnnouncement;

              return (
                <article
                  key={item.id}
                  aria-hidden={!isActive}
                  className={`group relative col-start-1 row-start-1 min-h-[320px] sm:min-h-[380px] lg:min-h-[420px] flex items-center transition-all duration-500 ease-out ${
                    isActive
                      ? 'opacity-100 translate-x-0 z-10'
                      : isBefore
                        ? 'opacity-0 -translate-x-10 pointer-events-none z-0'
                        : 'opacity-0 translate-x-10 pointer-events-none z-0'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="pointer-events-none absolute inset-0 w-full h-full object-cover object-[76%_35%] sm:object-right dark:opacity-80"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FAF8F4] via-[#FAF8F4]/92 sm:via-[#FAF8F4]/82 to-[#FAF8F4]/40 sm:to-transparent dark:from-[#141418] dark:via-[#141418]/92 sm:dark:via-[#141418]/82 dark:to-[#141418]/45 sm:dark:to-black/25"
                  />

                  <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
                    <div className="max-w-2xl">
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-lg bg-[#FF9F1C] text-xs font-bold text-[#07076B] tabular-nums">
                          Annonce 0{index + 1}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-black/75 dark:text-white/80 tabular-nums">
                          <Calendar
                            className="w-3.5 h-3.5 text-[#D97706] dark:text-[#FF9F1C] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item.date}</span>
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm font-semibold text-[#B45309] dark:text-[#FF9F1C] mb-2">
                        {item.subtitle}
                      </p>

                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#111827] dark:text-white leading-tight mb-4">
                        {item.title}
                      </h3>

                      <p className="text-sm sm:text-base text-black/80 dark:text-white/85 leading-relaxed max-w-xl">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="bg-[#F3EFE7] dark:bg-[#0E0E12] border-t border-black/10 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {ANNOUNCEMENTS.map((item, index) => {
                  const isActive = index === activeAnnouncement;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveAnnouncement(index)}
                      aria-label={`Afficher ${item.title}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9F1C] ${
                        isActive
                          ? 'w-9 bg-[#FF9F1C]'
                          : 'w-2.5 bg-black/20 dark:bg-white/25 hover:bg-black/40 dark:hover:bg-white/50'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-2 sm:gap-3 text-xs font-semibold">
                {ANNOUNCEMENTS.map((item, index) => {
                  const isActive = index === activeAnnouncement;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveAnnouncement(index)}
                      className={`px-2.5 py-1 rounded-lg transition-colors tabular-nums ${
                        isActive
                          ? 'bg-[#FF9F1C] text-[#07076B] font-bold'
                          : 'text-black/60 dark:text-white/65 hover:text-black dark:hover:text-white'
                      }`}
                    >
                      0{index + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Comment ça marche (Parcours animé sans cases) */}
      <section
        id="comment-ca-marche"
        ref={procReveal.ref}
        className={`py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto reveal-section ${
          procReveal.isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#0B12A8] dark:text-[#FF9F1C] mb-1.5">
              Méthode
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#07076B] dark:text-white">
              Comment ça marche
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#07076B]/75 dark:text-white/70 tabular-nums">
            <span className="inline-block w-2 h-2 rounded-full bg-[#FF9F1C] animate-pulse" aria-hidden="true" />
            <span>
              Étape active : {PROCESS_STEPS[activeStep].step} — {PROCESS_STEPS[activeStep].title}
            </span>
          </div>
        </div>

        <div
          className="relative"
          onMouseEnter={() => setIsStepPaused(true)}
          onMouseLeave={() => setIsStepPaused(false)}
          onFocus={() => setIsStepPaused(true)}
          onBlur={() => setIsStepPaused(false)}
        >
          {/* Desktop horizontal connecting track */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 -translate-y-1/2 left-[12.5%] right-[12.5%] h-[2px] bg-[#07076B]/12 dark:bg-white/15 rounded-full overflow-hidden"
          >
            <div
              className={`h-full bg-gradient-to-r from-[#07076B] via-[#0B12A8] to-[#FF9F1C] dark:from-[#FF9F1C] dark:to-[#FF9F1C] transition-all duration-700 ease-out ${
                activeStep === 0
                  ? 'w-0'
                  : activeStep === 1
                    ? 'w-1/3'
                    : activeStep === 2
                      ? 'w-2/3'
                      : 'w-full'
              }`}
            />
          </div>

          {/* Mobile / Tablet vertical connecting spine */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute left-7 sm:left-8 -translate-x-1/2 top-7 bottom-12 w-[2px] bg-[#07076B]/12 dark:bg-white/15 rounded-full overflow-hidden"
          >
            <div
              className={`w-full bg-gradient-to-b from-[#07076B] to-[#FF9F1C] dark:from-[#FF9F1C] dark:to-[#FF9F1C] transition-all duration-700 ease-out ${
                activeStep === 0
                  ? 'h-0'
                  : activeStep === 1
                    ? 'h-1/3'
                    : activeStep === 2
                      ? 'h-2/3'
                      : 'h-full'
              }`}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-8">
            {PROCESS_STEPS.map((step, index) => {
              const isActive = index === activeStep;
              const isPassed = index < activeStep;
              const StepIcon =
                index === 0
                  ? MessageCircle
                  : index === 1
                    ? Compass
                    : index === 2
                      ? FileCheck
                      : Rocket;
              const delayClass =
                index === 0
                  ? 'delay-0'
                  : index === 1
                    ? 'delay-100'
                    : index === 2
                      ? 'delay-200'
                      : 'delay-300';

              return (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  onMouseEnter={() => setActiveStep(index)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`group relative z-10 flex lg:flex-col items-start lg:items-center text-left lg:text-center gap-5 lg:gap-0 transition-all duration-700 ease-out ${delayClass} ${
                    procReveal.isVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-6'
                  } focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF9F1C] rounded-2xl`}
                >
                  {/* Animated milestone circle */}
                  <div
                    className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shrink-0 lg:mb-6 transition-all duration-500 ease-out ${
                      isActive
                        ? 'bg-[#FF9F1C] text-[#07076B] scale-110 shadow-[0_10px_28px_rgba(255,159,28,0.38)]'
                        : isPassed
                          ? 'bg-[#07076B] dark:bg-[#0B12A8] text-white border-2 border-[#FF9F1C]'
                          : 'bg-white dark:bg-[#050520] text-[#07076B] dark:text-white/85 border-2 border-[#07076B]/20 dark:border-white/20 group-hover:border-[#FF9F1C] group-hover:scale-105'
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border-2 border-[#FF9F1C] animate-caex-pulse-ring"
                      />
                    )}
                    <StepIcon
                      className={`w-6 h-6 transition-transform duration-300 ${
                        isActive ? 'scale-110' : 'group-hover:scale-110'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Open typography without box containers */}
                  <div className="flex-1 pt-0.5 lg:pt-0 lg:px-2">
                    <div
                      className={`font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase tabular-nums mb-1.5 transition-colors duration-300 ${
                        isActive
                          ? 'text-[#D97706] dark:text-[#FF9F1C]'
                          : 'text-[#07076B]/55 dark:text-white/50'
                      }`}
                    >
                      Étape {step.step}
                    </div>

                    <h3
                      className={`font-display font-extrabold text-lg sm:text-xl mb-2 transition-all duration-300 ${
                        isActive
                          ? 'text-[#07076B] dark:text-white lg:-translate-y-0.5'
                          : 'text-[#07076B]/80 dark:text-white/75 group-hover:text-[#07076B] dark:group-hover:text-white'
                      }`}
                    >
                      {step.title}
                    </h3>

                    <div
                      aria-hidden="true"
                      className={`h-0.5 rounded-full bg-[#FF9F1C] mb-3 lg:mx-auto transition-all duration-500 ease-out ${
                        isActive ? 'w-12 opacity-100' : 'w-0 opacity-0'
                      }`}
                    />

                    <p
                      className={`text-sm leading-relaxed transition-colors duration-300 ${
                        isActive
                          ? 'text-black dark:text-white/95'
                          : 'text-black/75 dark:text-white/65'
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FAQ en accordéon */}
      <section
        id="faq"
        ref={faqReveal.ref}
        className={`py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto reveal-section ${
          faqReveal.isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mb-8 text-center">
          <p className="text-xs sm:text-sm font-semibold text-[#0B12A8] dark:text-[#FF9F1C] mb-1.5">
            Questions fréquentes
          </p>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#07076B] dark:text-white">
            Foire aux questions
          </h2>

          <div className="mt-6 flex justify-center">
            <div className="relative inline-flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full bg-[#0B12A8]/12 dark:bg-[#FF9F1C]/15 blur-2xl"
              />
              <img
                src={FAQ_ROBOT_SRC}
                alt="Assistant robot CAEX pour les questions fréquentes"
                className="relative w-36 h-auto sm:w-44 object-contain animate-caex-float drop-shadow-[0_14px_24px_rgba(7,7,107,0.18)] dark:drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
              />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white dark:bg-[#09092E] border border-[#07076B]/12 dark:border-white/12 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left font-display font-bold text-base sm:text-lg text-[#07076B] dark:text-white hover:bg-[#F3F4F8]/60 dark:hover:bg-white/5 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#FF9F1C]"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#FF9F1C] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-5 sm:px-6 pb-5 pt-3.5 text-sm sm:text-base text-black dark:text-white/80 leading-relaxed whitespace-pre-line border-t border-[#07076B]/8 dark:border-white/10"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. Appel à l'action WhatsApp */}
      <section
        id="contact"
        ref={ctaReveal.ref}
        className={`w-full pt-8 sm:pt-12 pb-0 reveal-section ${
          ctaReveal.isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="relative w-full overflow-hidden bg-gradient-to-br from-[#07076B] via-[#080C82] to-[#0B12A8] text-white border-y border-white/15">
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative z-10 w-[53%] sm:w-[54%] md:max-w-[50%] lg:max-w-lg py-9 sm:py-14 md:py-16 lg:py-20">
              <p className="text-[11px] sm:text-sm font-semibold text-[#FF9F1C] mb-1.5 sm:mb-2">
                Contact direct · Kinshasa, RDC
              </p>
              <h2
                className="font-display font-extrabold text-xl sm:text-3xl lg:text-4xl text-white mb-2.5 sm:mb-3 leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Échangeons directement sur WhatsApp
              </h2>
              <p className="text-xs sm:text-base text-white/85 leading-relaxed mb-5 sm:mb-7">
                Aucun formulaire à remplir : contactez notre équipe en un clic
                pour nous parler de votre besoin.
              </p>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[46px] sm:min-h-[52px] px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs sm:text-base shadow-[0_10px_24px_rgba(22,163,74,0.32)] transition-all duration-150 active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Conseillère CAEX agrandie à côté du texte, bras appuyé sur le bas de la bannière */}
            <img
              src={CONTACT_ADVISOR_SRC}
              alt="Conseillère CAEX prête à échanger sur WhatsApp"
              className="pointer-events-none select-none absolute bottom-0 -right-10 sm:-right-8 md:-right-4 lg:right-0 h-[215px] sm:h-[290px] md:h-[102%] lg:h-[104%] translate-y-[2.2%] w-auto max-w-none object-contain object-bottom drop-shadow-[0_12px_28px_rgba(0,0,0,0.32)]"
            />
          </div>
        </div>
      </section>
    </>
  );
};
