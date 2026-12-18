import React from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import {
  EMAIL_ADDRESS,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  LOGO_DARK_THEME_SRC,
  LOGO_LIGHT_THEME_SRC,
  PHONE_DISPLAY,
  PHONE_NUMBER,
  TIKTOK_URL,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/caexData';
import { PageView, ThemeMode } from './Navbar';

interface FooterProps {
  theme: ThemeMode;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ theme, onNavigate }) => {
  return (
    <footer className="border-t border-[#07076B]/10 dark:border-white/12 bg-[#F3F4F8] dark:bg-[#050520] text-black dark:text-white transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Logo & Slogan */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-12 h-12 flex items-center justify-center shrink-0">
                <img
                  src={theme === 'dark' ? LOGO_DARK_THEME_SRC : LOGO_LIGHT_THEME_SRC}
                  alt="Logo officiel CAEX"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </span>
              <div>
                <div className="font-display font-extrabold text-xl text-[#07076B] dark:text-white">
                  CAEX
                </div>
                <div className="text-xs font-medium text-black/75 dark:text-white/70">
                  Cap d&apos;Excellence · Kinshasa, RDC
                </div>
              </div>
            </div>

            <p className="text-sm sm:text-base font-medium text-black dark:text-white/85 max-w-sm">
              L&apos;excellence au service de votre avenir.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h2 className="font-display font-bold text-sm text-[#07076B] dark:text-[#FF9F1C] mb-3.5">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'accueil')}
                  className="text-[#07076B]/80 dark:text-white/80 hover:text-[#07076B] dark:hover:text-[#FF9F1C] transition-colors"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-[#07076B]/80 dark:text-white/80 hover:text-[#07076B] dark:hover:text-[#FF9F1C] transition-colors"
                >
                  À propos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'solutions')}
                  className="text-[#07076B]/80 dark:text-white/80 hover:text-[#07076B] dark:hover:text-[#FF9F1C] transition-colors"
                >
                  Solutions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'annonces')}
                  className="text-[#07076B]/80 dark:text-white/80 hover:text-[#07076B] dark:hover:text-[#FF9F1C] transition-colors"
                >
                  Annonces
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'contact')}
                  className="text-[#07076B]/80 dark:text-white/80 hover:text-[#07076B] dark:hover:text-[#FF9F1C] transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="md:col-span-4">
            <h2 className="font-display font-bold text-sm text-[#07076B] dark:text-[#FF9F1C] mb-3.5">
              Contact direct
            </h2>
            <div className="space-y-3 text-sm">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 font-semibold text-[#07076B] dark:text-white hover:text-[#0B12A8] dark:hover:text-[#FF9F1C] transition-colors tabular-nums"
              >
                <MessageCircle
                  className="w-4 h-4 text-[#FF9F1C] shrink-0"
                  aria-hidden="true"
                />
                <span>WhatsApp : {WHATSAPP_DISPLAY}</span>
              </a>

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="flex items-center gap-2.5 font-semibold text-[#07076B] dark:text-white hover:text-[#0B12A8] dark:hover:text-[#FF9F1C] transition-colors tabular-nums"
              >
                <Phone
                  className="w-4 h-4 text-[#FF9F1C] shrink-0"
                  aria-hidden="true"
                />
                <span>Téléphone : {PHONE_DISPLAY}</span>
              </a>

              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="flex items-center gap-2.5 font-semibold text-[#07076B] dark:text-white hover:text-[#0B12A8] dark:hover:text-[#FF9F1C] transition-colors break-all"
              >
                <Mail
                  className="w-4 h-4 text-[#FF9F1C] shrink-0"
                  aria-hidden="true"
                />
                <span>Email : {EMAIL_ADDRESS}</span>
              </a>
            </div>

            {/* Social Icons: Facebook, Instagram, TikTok */}
            <div className="flex items-center gap-3 mt-5">
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CAEX sur Facebook"
                className="w-10 h-10 rounded-xl bg-white dark:bg-[#000012] border border-[#07076B]/12 dark:border-white/15 flex items-center justify-center text-[#07076B] dark:text-white hover:border-[#FF9F1C] hover:text-[#FF9F1C] transition-colors"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M13.5 22v-8.5h2.8l.4-3.3h-3.2V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.3h2.8V22h3.4z" />
                </svg>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CAEX sur Instagram"
                className="w-10 h-10 rounded-xl bg-white dark:bg-[#000012] border border-[#07076B]/12 dark:border-white/15 flex items-center justify-center text-[#07076B] dark:text-white hover:border-[#FF9F1C] hover:text-[#FF9F1C] transition-colors"
              >
                <svg
                  className="w-4 h-4 stroke-current fill-none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CAEX sur TikTok"
                className="w-10 h-10 rounded-xl bg-white dark:bg-[#000012] border border-[#07076B]/12 dark:border-white/15 flex items-center justify-center text-[#07076B] dark:text-white hover:border-[#FF9F1C] hover:text-[#FF9F1C] transition-colors"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.74a4.85 4.85 0 0 1-1.01-.05z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#07076B]/10 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-black dark:text-white/65">
          <p>© {new Date().getFullYear()} CAEX (Cap d&apos;Excellence). Tous droits réservés.</p>
          <p>Kinshasa, République Démocratique du Congo</p>
        </div>
      </div>
    </footer>
  );
};
