import React from 'react';
import {
  Activity,
  Bot,
  CreditCard,
  FolderKanban,
  Globe,
  Layers,
  Wallet,
} from 'lucide-react';
import { EDU_DESIGN_CARD_MODEL_SRC } from '../data/caexData';

interface SolutionVisualProps {
  solutionId: string;
}

export const SolutionIcon: React.FC<{
  solutionId: string;
  className?: string;
}> = ({ solutionId, className = 'w-6 h-6' }) => {
  switch (solutionId) {
    case 'edu-design':
      return <CreditCard className={className} aria-hidden="true" />;
    case 'optimus':
      return <Layers className={className} aria-hidden="true" />;
    case 'agents-ia':
      return <Bot className={className} aria-hidden="true" />;
    case 'sites-web':
      return <Globe className={className} aria-hidden="true" />;
    default:
      return <Layers className={className} aria-hidden="true" />;
  }
};

export const SolutionVisual: React.FC<SolutionVisualProps> = ({ solutionId }) => {
  if (solutionId === 'edu-design') {
    return (
      <div className="rounded-2xl overflow-hidden border border-[#07076B]/15 dark:border-white/15 bg-white shadow-md">
        <img
          src={EDU_DESIGN_CARD_MODEL_SRC}
          alt="Modèle de carte d'élève CAEX Edu-Design"
          className="w-full h-auto block"
        />
      </div>
    );
  }

  if (solutionId === 'optimus') {
    return (
      <div className="rounded-2xl bg-gradient-to-br from-[#07076B] to-[#0B12A8] p-5 sm:p-6 text-white">
        <div className="text-xs font-semibold text-[#FF9F1C] mb-3">
          Architecture modulaire — Phase pilote
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-white/12 border border-white/15 p-3">
            <FolderKanban className="w-5 h-5 text-[#FF9F1C] mb-2" aria-hidden="true" />
            <div className="font-display font-bold text-sm text-white">Dossiers</div>
            <div className="mt-1.5 space-y-1" aria-hidden="true">
              <div className="h-1.5 w-full rounded bg-white/25" />
              <div className="h-1.5 w-2/3 rounded bg-white/15" />
            </div>
          </div>
          <div className="rounded-xl bg-white/12 border border-white/15 p-3">
            <Activity className="w-5 h-5 text-[#FF9F1C] mb-2" aria-hidden="true" />
            <div className="font-display font-bold text-sm text-white">Suivi</div>
            <div className="mt-1.5 space-y-1" aria-hidden="true">
              <div className="h-1.5 w-full rounded bg-white/25" />
              <div className="h-1.5 w-3/4 rounded bg-white/15" />
            </div>
          </div>
          <div className="rounded-xl bg-white/12 border border-white/15 p-3">
            <Wallet className="w-5 h-5 text-[#FF9F1C] mb-2" aria-hidden="true" />
            <div className="font-display font-bold text-sm text-white">Caisse</div>
            <div className="mt-1.5 space-y-1" aria-hidden="true">
              <div className="h-1.5 w-full rounded bg-white/25" />
              <div className="h-1.5 w-1/2 rounded bg-white/15" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (solutionId === 'agents-ia') {
    return (
      <div className="rounded-2xl bg-gradient-to-br from-[#07076B] to-[#0B12A8] p-6 text-white">
        <div className="flex items-center justify-between gap-3">
          <div className="flex-1 rounded-xl bg-white/10 border border-white/15 p-3.5 text-center">
            <div className="text-xs font-semibold text-white/75 mb-1">Demande</div>
            <div className="h-2 w-12 mx-auto rounded bg-white/30" />
          </div>
          <div className="w-6 h-0.5 bg-[#FF9F1C] shrink-0" aria-hidden="true" />
          <div className="flex-1 rounded-xl bg-[#FF9F1C]/20 border border-[#FF9F1C]/50 p-3.5 text-center">
            <Bot className="w-5 h-5 text-[#FF9F1C] mx-auto mb-1" aria-hidden="true" />
            <div className="text-xs font-bold text-white">Traitement IA</div>
          </div>
          <div className="w-6 h-0.5 bg-[#FF9F1C] shrink-0" aria-hidden="true" />
          <div className="flex-1 rounded-xl bg-white/10 border border-white/15 p-3.5 text-center">
            <div className="text-xs font-semibold text-white/75 mb-1">Action</div>
            <div className="h-2 w-12 mx-auto rounded bg-white/30" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#07076B] to-[#0B12A8] p-6 text-white">
      <div className="rounded-xl bg-white text-[#07076B] p-4 shadow-sm">
        <div className="flex items-center gap-1.5 mb-3" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-[#07076B]/25" />
          <span className="w-2 h-2 rounded-full bg-[#07076B]/25" />
          <span className="w-2 h-2 rounded-full bg-[#FF9F1C]" />
          <span className="ml-2 h-2 w-28 rounded bg-[#F3F4F8]" />
        </div>
        <div className="grid grid-cols-12 gap-3" aria-hidden="true">
          <div className="col-span-7 space-y-2">
            <div className="h-3 w-4/5 rounded bg-[#07076B]" />
            <div className="h-2 w-full rounded bg-[#07076B]/15" />
            <div className="h-2 w-2/3 rounded bg-[#07076B]/15" />
            <div className="h-6 w-24 rounded-lg bg-[#FF9F1C] mt-2" />
          </div>
          <div className="col-span-5 rounded-lg bg-[#F3F4F8] border border-[#07076B]/10 p-2 flex flex-col justify-between">
            <div className="h-8 rounded bg-[#0B12A8]/15" />
            <div className="h-2 w-3/4 rounded bg-[#07076B]/20 mt-2" />
          </div>
        </div>
      </div>
    </div>
  );
};
