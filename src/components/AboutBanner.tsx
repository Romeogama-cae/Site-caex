import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

interface AboutBannerProps {
  onOpenAbout: () => void;
}

export const AboutBanner: React.FC<AboutBannerProps> = ({ onOpenAbout }) => {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="a-propos-banniere"
      ref={ref}
      className={`w-full py-4 sm:py-6 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="relative w-full overflow-hidden bg-gradient-to-r from-[#07076B] via-[#091093] to-[#0B12A8] border-y border-white/12">
        {/* Blueprint geometric motif reflecting CAEX's beginnings (student card origin sketches) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 82% 50%, rgba(255, 159, 28, 0.16), transparent 46%), radial-gradient(circle at 14% 20%, rgba(255, 255, 255, 0.08), transparent 45%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />

        {/* Stylized origin card blueprint geometry on the right side */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 h-[125%] w-auto opacity-30 hidden sm:block"
        >
          {/* Back blueprint card sketch */}
          <rect
            x="92"
            y="24"
            width="210"
            height="132"
            rx="16"
            transform="rotate(-8 92 24)"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          {/* Front blueprint card sketch symbolizing the initial student ID card idea */}
          <rect
            x="148"
            y="48"
            width="224"
            height="140"
            rx="18"
            fill="rgba(7,7,107,0.35)"
            stroke="rgba(255,159,28,0.65)"
            strokeWidth="1.75"
          />
          {/* Abstract portrait frame + lines on the blueprint card */}
          <rect
            x="170"
            y="78"
            width="44"
            height="54"
            rx="10"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.5"
          />
          <circle
            cx="192"
            cy="97"
            r="9"
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="1.5"
          />
          <path
            d="M178 124C178 116 184 112 192 112C200 112 206 116 206 124"
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <line
            x1="230"
            y1="88"
            x2="342"
            y2="88"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="230"
            y1="106"
            x2="316"
            y2="106"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="230"
            y1="124"
            x2="294"
            y2="124"
            stroke="rgba(255,159,28,0.6)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Concentric origin arcs */}
          <circle
            cx="372"
            cy="48"
            r="38"
            stroke="rgba(255,159,28,0.35)"
            strokeWidth="1.25"
          />
          <circle
            cx="372"
            cy="48"
            r="58"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1"
          />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-16">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-12">
            <div className="max-w-3xl">
              <p className="text-xs sm:text-sm font-semibold text-[#FF9F1C] mb-2.5">
                À propos · Nos débuts
              </p>
              <h2
                className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white leading-snug"
                style={{ textWrap: 'balance' }}
              >
                CAEX est née le 1er novembre 2024 autour d&apos;une idée qui
                était celle de…
              </h2>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={onOpenAbout}
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-2xl bg-[#FF9F1C] hover:bg-[#f09212] text-[#07076B] font-bold text-sm sm:text-base shadow-md transition-transform duration-150 active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Voir plus</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
