import React from 'react';
import {
  ArrowLeft,
  Compass,
  MessageCircle,
  Target,
} from 'lucide-react';
import { ABOUT_VALUES, buildWhatsAppUrl } from '../data/caexData';
import { ThemeMode } from './Navbar';

interface AboutPageProps {
  theme: ThemeMode;
  onBackHome: () => void;
}

const ROBOT_IMAGE_SRC =
  '/assets/aistudio/BackgroundEraser_20261217_162422488_7728277a.png';
const TRANSPORT_LIGHT_SRC =
  '/assets/aistudio/Logos_des_departements_et_secteurs_CAEX_20261214_101923_0000_7403bec1.png';
const TRANSPORT_DARK_SRC =
  '/assets/aistudio/file_0000000097348212a8fd2f7d5a59074b_cc83a2db.png';
const IMMOBILIER_LIGHT_SRC =
  '/assets/aistudio/Logos_des_departements_et_secteurs_CAEX_20261214_102003_0000_783018ce.png';
const IMMOBILIER_DARK_SRC =
  '/assets/aistudio/file_000000007f40820eadabc26aa288c8e1_e625563f.png';
const TEAM_SUPPORT_IMAGE_SRC =
  '/assets/aistudio/1797535505582_bbacab01.png';

export const AboutPage: React.FC<AboutPageProps> = ({ theme, onBackHome }) => {
  return (
    <div>
      {/* Accueil À propos pleine largeur : animation avec robot à gauche et écrits à droite */}
      <section className="w-full pt-0 pb-8">
        <div className="relative w-full bg-gradient-to-b from-[#07076B] via-[#060A5E] to-[#04083C] text-white overflow-hidden">
          {/* Ambient radial highlight behind robot */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 24% 52%, rgba(255, 159, 28, 0.18), transparent 44%), radial-gradient(circle at 30% 50%, rgba(11, 18, 168, 0.45), transparent 55%)',
            }}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
            <div className="grid grid-cols-12 gap-3 sm:gap-8 lg:gap-10 items-center">
              {/* Left Column: Animated CAEX Robot Mascot */}
              <div className="col-span-5 flex items-center justify-center animate-caex-enter-left">
                <div className="relative w-44 h-44 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-[24rem] lg:h-[24rem] xl:w-[26rem] xl:h-[26rem] flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-4 rounded-full border border-[#FF9F1C]/25"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-7 rounded-full bg-[#FF9F1C]/15 blur-2xl"
                  />
                  <img
                    src={ROBOT_IMAGE_SRC}
                    alt="Mascotte robot CAEX portant le t-shirt Cap d'Excellence"
                    referrerPolicy="no-referrer"
                    className="relative z-10 w-full h-full object-contain drop-shadow-2xl animate-caex-float"
                  />
                </div>
              </div>

              {/* Right Column: Hero Text with smooth entrance */}
              <div className="col-span-7 animate-caex-enter-right">
                <button
                  type="button"
                  onClick={onBackHome}
                  className="inline-flex items-center gap-1.5 sm:gap-2 min-h-[36px] sm:min-h-[40px] px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/10 hover:bg-white/16 border border-white/20 text-[11px] sm:text-sm font-semibold text-white mb-4 sm:mb-6 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                  <span>Retour à l&apos;accueil</span>
                </button>

                <p className="text-[11px] sm:text-sm font-semibold text-[#FF9F1C] mb-1.5 sm:mb-3">
                  À propos · Kinshasa, RDC
                </p>
                <h1
                  className="font-display font-extrabold tracking-tight text-white leading-[1.08] mb-2.5 sm:mb-4"
                  style={{
                    fontSize: 'clamp(1.35rem, 4vw, 3.35rem)',
                    textWrap: 'balance',
                  }}
                >
                  CAEX — Cap d&apos;Excellence
                </h1>
                <p className="text-xs sm:text-base lg:text-lg text-white/85 leading-relaxed max-w-2xl">
                  Une structure en développement à Kinshasa, engagée dans la
                  conception d&apos;outils numériques utiles pour les écoles, les
                  PME et les organisations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Histoire, Mission & Vision */}
      <section className="py-6 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Histoire */}
          <div className="lg:col-span-6 rounded-3xl bg-[#F3F4F8] dark:bg-[#09092E] border border-[#07076B]/10 dark:border-white/12 p-7 sm:p-9">
            <p className="text-xs font-semibold text-[#0B12A8] dark:text-[#FF9F1C] mb-2">
              01. Histoire
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#07076B] dark:text-white mb-4">
              Une origine ancrée dans le besoin scolaire
            </h2>
            <p className="text-sm sm:text-base text-black dark:text-white/85 leading-relaxed mb-4">
              CAEX (Cap d&apos;Excellence) est née le{' '}
              <strong className="font-semibold text-black dark:text-white">
                1er novembre 2024
              </strong>{' '}
              autour d&apos;une idée concrète : créer des cartes d&apos;élèves
              fiables et soignées pour les établissements scolaires.
            </p>
            <p className="text-sm sm:text-base text-black dark:text-white/80 leading-relaxed">
              À partir de cette initiative à Kinshasa, la structure se développe
              progressivement vers des solutions numériques plus larges,
              pensées pour simplifier l&apos;organisation quotidienne des écoles
              et des institutions.
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-6">
            <div className="rounded-3xl bg-white dark:bg-[#09092E] border border-[#07076B]/12 dark:border-white/12 p-7 sm:p-8">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-10 rounded-xl bg-[#F3F4F8] dark:bg-[#0B12A8] flex items-center justify-center text-[#0B12A8] dark:text-[#FF9F1C]">
                  <Target className="w-5 h-5" aria-hidden="true" />
                </span>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-[#07076B] dark:text-white">
                  Mission
                </h2>
              </div>
              <p className="text-sm sm:text-base text-black dark:text-white/85 leading-relaxed">
                Concevoir et déployer des solutions pratiques et durables qui
                répondent aux besoins réels des écoles et des organisations, sans
                complexité inutile.
              </p>
            </div>

            <div className="rounded-3xl bg-white dark:bg-[#09092E] border border-[#07076B]/12 dark:border-white/12 p-7 sm:p-8">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-10 rounded-xl bg-[#F3F4F8] dark:bg-[#0B12A8] flex items-center justify-center text-[#0B12A8] dark:text-[#FF9F1C]">
                  <Compass className="w-5 h-5" aria-hidden="true" />
                </span>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-[#07076B] dark:text-white">
                  Vision
                </h2>
              </div>
              <p className="text-sm sm:text-base text-black dark:text-white/85 leading-relaxed">
                Devenir une structure de référence à Kinshasa et au-delà dans
                l&apos;accompagnement numérique et opérationnel des structures
                éducatives et professionnelles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-6">
          <p className="text-xs sm:text-sm font-semibold text-[#0B12A8] dark:text-[#FF9F1C] mb-1.5">
            02. Principes directeurs
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#07076B] dark:text-white">
            Nos valeurs
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:gap-6">
          {ABOUT_VALUES.map((val, idx) => (
            <div
              key={val.title}
              className="rounded-2xl bg-[#F3F4F8] dark:bg-[#09092E] border border-[#07076B]/10 dark:border-white/12 p-4 sm:p-6 transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="text-xs font-bold text-[#FF9F1C] tabular-nums mb-1.5 sm:mb-2">
                0{idx + 1}
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-[#07076B] dark:text-white mb-1.5 sm:mb-2">
                {val.title}
              </h3>
              <p className="text-xs sm:text-sm text-black dark:text-white/80 leading-relaxed">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Mot du fondateur étendu sur toute la largeur en fond bleu */}
      <section className="w-full my-6 bg-gradient-to-r from-[#07076B] via-[#091093] to-[#0B12A8] text-white border-y border-white/12 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#FF9F1C] mb-1.5">
                03. Mot du fondateur
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                Roméo Gama Lempia
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-white/75">
              Fondateur de CAEX (Cap d&apos;Excellence) · Kinshasa, RDC
            </p>
          </div>

          <div className="rounded-3xl bg-white/10 border border-white/15 p-7 sm:p-10">
            <blockquote className="text-base sm:text-lg text-white/95 leading-relaxed">
              <p>
                &laquo;&nbsp;Depuis que je me suis consacré à CAEX, mon ambition
                s&rsquo;est tourné sur le fait de bâtir une structure capable
                d&rsquo;apporter une réelle valeur ajoutée dans les domaines du
                numérique, mobilier et de l&rsquo;immobilier. Des secteurs
                essentiels pour accompagner la croissance, améliorer le confort
                des africains en générale et des congolais en
                particulier.&nbsp;&raquo;
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Secteurs prévus */}
      <section className="py-6 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-[#F3F4F8] dark:bg-[#050520] border border-[#07076B]/10 dark:border-white/12 p-7 sm:p-9">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p className="text-xs font-semibold text-[#0B12A8] dark:text-[#FF9F1C] mb-2">
                04. Perspectives
              </p>
              <h2 className="font-display font-bold text-2xl text-[#07076B] dark:text-white">
                Transport et immobilier
              </h2>
            </div>
            <p className="text-sm font-bold text-[#0B12A8] dark:text-[#FF9F1C]">
              Secteurs prévus, non lancés
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center justify-center rounded-2xl bg-white dark:bg-[#000012] border border-[#07076B]/10 dark:border-white/12 p-5 sm:p-6">
              <div className="w-full max-w-[300px] aspect-[3/1] overflow-hidden flex items-center justify-center">
                <img
                  src={theme === 'dark' ? TRANSPORT_DARK_SRC : TRANSPORT_LIGHT_SRC}
                  alt="CAEX — Secteur du transport et logistique"
                  referrerPolicy="no-referrer"
                  className={
                    theme === 'dark'
                      ? 'w-full h-full object-contain object-center mix-blend-screen'
                      : 'w-full h-full object-cover object-center'
                  }
                />
              </div>
            </div>

            <div className="flex items-center justify-center rounded-2xl bg-white dark:bg-[#000012] border border-[#07076B]/10 dark:border-white/12 p-5 sm:p-6">
              <div className="w-full max-w-[300px] aspect-[3/1] overflow-hidden flex items-center justify-center">
                <img
                  src={
                    theme === 'dark'
                      ? IMMOBILIER_DARK_SRC
                      : IMMOBILIER_LIGHT_SRC
                  }
                  alt="CAEX — Secteur de l'immobilier et habitat urbain"
                  referrerPolicy="no-referrer"
                  className={
                    theme === 'dark'
                      ? 'w-full h-full object-contain object-center mix-blend-screen'
                      : 'w-full h-full object-cover object-center'
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width WhatsApp CTA on About Page with larger representative leaning on bottom edge */}
      <section className="w-full mt-6 bg-gradient-to-r from-[#064E46] via-[#075E54] to-[#0D7C6E] text-white border-t border-white/12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-12 items-end gap-2 sm:gap-6">
          <div className="col-span-6 sm:col-span-7 py-9 sm:py-14 lg:py-16 relative z-10">
            <h2 className="font-display font-bold text-xl sm:text-3xl lg:text-4xl text-white mb-2 sm:mb-3">
              Échanger avec l&apos;équipe CAEX
            </h2>
            <p className="text-xs sm:text-base lg:text-lg text-white/90 mb-5 sm:mb-7 max-w-xl">
              Discutez directement de vos besoins sur WhatsApp.
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[50px] px-4 sm:px-6 py-2.5 sm:py-3 rounded-2xl bg-[#25D366] hover:bg-[#1fc15b] text-[#042F29] border border-white/40 font-bold text-xs sm:text-base shadow-lg transition-transform duration-150 active:scale-[0.98] whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Écrire sur WhatsApp</span>
            </a>
          </div>

          <div className="col-span-6 sm:col-span-5 self-end flex justify-end items-end pointer-events-none">
            <img
              src={TEAM_SUPPORT_IMAGE_SRC}
              alt="Conseillère CAEX prête à échanger sur WhatsApp"
              referrerPolicy="no-referrer"
              className="h-52 sm:h-80 lg:h-[24rem] xl:h-[26rem] w-auto max-w-none object-contain object-right-bottom translate-y-[4%] drop-shadow-xl"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
