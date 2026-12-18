import React, { useEffect } from 'react';
import { Check, MessageCircle, X } from 'lucide-react';
import {
  AGENTS_IA_LOGO_SRC,
  EDU_DESIGN_IMAGE_SRC,
  OPTIMUS_LOGO_SRC,
  SolutionItem,
  buildWhatsAppUrl,
} from '../data/caexData';
import { SolutionIcon, SolutionVisual } from './SolutionVisual';

interface SolutionModalProps {
  solution: SolutionItem | null;
  onClose: () => void;
}

export const SolutionModal: React.FC<SolutionModalProps> = ({
  solution,
  onClose,
}) => {
  useEffect(() => {
    if (!solution) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [solution, onClose]);

  if (!solution) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-solution-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#000012]/80 backdrop-blur-sm animate-caex-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Window */}
      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#09092E] text-black dark:text-white border border-[#07076B]/15 dark:border-white/15 shadow-2xl p-6 sm:p-8 animate-caex-modal">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3.5">
            {solution.id === 'edu-design' ? (
              <span className="w-14 h-14 rounded-2xl bg-white border border-[#07076B]/10 dark:border-white/15 overflow-hidden flex items-center justify-center shrink-0">
                <img
                  src={EDU_DESIGN_IMAGE_SRC}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-contain scale-110"
                />
              </span>
            ) : solution.id === 'optimus' ? (
              <span className="w-14 h-14 rounded-2xl bg-[#07076B] border border-[#07076B]/15 dark:border-white/20 p-1 overflow-hidden flex items-center justify-center shrink-0">
                <img
                  src={OPTIMUS_LOGO_SRC}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-contain"
                />
              </span>
            ) : solution.id === 'agents-ia' ? (
              <span className="w-14 h-14 rounded-2xl border border-[#07076B]/15 dark:border-white/20 overflow-hidden shrink-0">
                <img
                  src={AGENTS_IA_LOGO_SRC}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-cover object-[48%_28%]"
                />
              </span>
            ) : (
              <span className="w-12 h-12 rounded-2xl bg-[#F3F4F8] dark:bg-[#0B12A8] border border-[#07076B]/10 dark:border-white/15 flex items-center justify-center text-[#0B12A8] dark:text-[#FF9F1C] shrink-0">
                <SolutionIcon solutionId={solution.id} className="w-6 h-6" />
              </span>
            )}
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0B12A8] dark:text-[#FF9F1C]">
                <span>{solution.category}</span>
                {solution.status && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{solution.status}</span>
                  </>
                )}
              </div>
              <h3
                id="modal-solution-title"
                className="font-display font-extrabold text-xl sm:text-2xl text-[#07076B] dark:text-white mt-0.5"
              >
                {solution.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre"
            className="w-10 h-10 rounded-xl bg-[#F3F4F8] dark:bg-[#0B12A8] hover:bg-[#07076B]/10 dark:hover:bg-white/15 flex items-center justify-center text-[#07076B] dark:text-white transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF9F1C]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visual */}
        <div className="mb-6">
          <SolutionVisual solutionId={solution.id} />
        </div>

        {/* Description */}
        <p className="text-sm sm:text-base text-black dark:text-white/85 leading-relaxed mb-6">
          {solution.description}
        </p>

        {/* Edu-Design Pricing */}
        {solution.pricing && (
          <div className="mb-6">
            <h4 className="font-display font-bold text-base text-[#07076B] dark:text-white mb-3">
              Tarifs par carte
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {solution.pricing.map((tier) => (
                <div
                  key={tier.name}
                  className="rounded-2xl bg-[#F3F4F8] dark:bg-[#000012] border border-[#07076B]/10 dark:border-white/15 p-4"
                >
                  <div className="text-xs font-semibold text-[#0B12A8] dark:text-[#FF9F1C] mb-1">
                    {tier.name}
                  </div>
                  <div className="font-display font-extrabold text-xl text-[#07076B] dark:text-white tabular-nums">
                    {tier.price}
                  </div>
                  <p className="text-xs text-black dark:text-white/75 mt-1.5 leading-relaxed">
                    {tier.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Optimus Modules */}
        {solution.modules && (
          <div className="mb-6">
            <h4 className="font-display font-bold text-base text-[#07076B] dark:text-white mb-3">
              Modules inclus
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {solution.modules.map((mod) => (
                <div
                  key={mod}
                  className="rounded-2xl bg-[#F3F4F8] dark:bg-[#000012] border border-[#07076B]/10 dark:border-white/15 px-4 py-3 font-display font-bold text-sm text-[#07076B] dark:text-white"
                >
                  {mod}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Key Points */}
        <ul className="space-y-2.5 mb-7">
          {solution.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-black dark:text-white/85"
            >
              <Check
                className="w-4 h-4 text-[#FF9F1C] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Footer Actions */}
        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-4 border-t border-[#07076B]/10 dark:border-white/10">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2.5 rounded-xl border border-[#07076B]/15 dark:border-white/20 text-sm font-semibold text-[#07076B] dark:text-white hover:bg-[#F3F4F8] dark:hover:bg-white/10 transition-colors"
          >
            Fermer
          </button>
          <a
            href={buildWhatsAppUrl(solution.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-xl bg-[#FF9F1C] hover:bg-[#f09212] text-[#07076B] font-bold text-sm transition-transform duration-150 active:scale-[0.98]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Écrire sur WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
