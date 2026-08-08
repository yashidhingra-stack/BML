import React from 'react';
import { Phone, MessageSquare, Calculator, Sparkles } from 'lucide-react';

interface QuickActionsBarProps {
  onOpenQuoteModal: () => void;
  onOpenCalculator: () => void;
}

export const QuickActionsBar: React.FC<QuickActionsBarProps> = ({
  onOpenQuoteModal,
  onOpenCalculator,
}) => {
  return (
    <div className="fixed bottom-4 left-4 right-4 z-30 lg:hidden bg-white border-[3px] border-slate-900 p-2 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex items-center justify-between gap-2">
      <a
        href="tel:+917355000078"
        className="flex-1 bg-slate-900 hover:bg-orange-600 text-white font-black uppercase text-[11px] tracking-wider py-2.5 border border-slate-900 flex items-center justify-center gap-1.5 transition-colors"
      >
        <Phone className="w-3.5 h-3.5 text-orange-500" />
        Call
      </a>

      <button
        onClick={onOpenCalculator}
        className="flex-1 bg-slate-100 text-slate-900 font-black uppercase text-[11px] tracking-wider py-2.5 border border-slate-900 flex items-center justify-center gap-1.5 cursor-pointer"
      >
        <Calculator className="w-3.5 h-3.5 text-orange-600" />
        Calc
      </button>

      <button
        onClick={onOpenQuoteModal}
        className="flex-1 bg-orange-600 text-white font-black uppercase text-[11px] tracking-wider py-2.5 border border-slate-900 flex items-center justify-center gap-1.5 cursor-pointer"
      >
        <Sparkles className="w-3.5 h-3.5" />
        Quote
      </button>
    </div>
  );
};
