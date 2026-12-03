import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Coins, ChevronDown, ChevronUp, Sparkles, Calculator } from 'lucide-react';
import { LanguageCode, TRANSLATIONS } from '../i18n/translations';

interface Module1Props {
  isExpanded: boolean;
  onToggle: () => void;
  onUpdateMintedCredits: (credits: number) => void;
  language: LanguageCode;
}

export const Module1Conversion: React.FC<Module1Props> = ({
  isExpanded,
  onToggle,
  onUpdateMintedCredits,
  language,
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.EN;
  const trackedTonnage = 14.2;
  const mintableCreditsCount = Math.floor(trackedTonnage);
  const [isMinting, setIsMinting] = useState(false);
  const [isMinted, setIsMinted] = useState(false);

  const handleMintCredits = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMinting(true);
    setTimeout(() => {
      setIsMinting(false);
      setIsMinted(true);
      onUpdateMintedCredits(mintableCreditsCount);

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#34d399', '#22d3ee', '#fbbf24'],
      });
    }, 1200);
  };

  const btnClass = isMinted
    ? "w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs font-mono transition-all flex items-center justify-center gap-2 bg-emerald-100 text-emerald-900 border border-emerald-300"
    : isMinting
    ? "w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs font-mono transition-all flex items-center justify-center gap-2 bg-amber-100 text-amber-900 border border-amber-300 animate-pulse"
    : "w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs font-mono transition-all flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20";

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-md overflow-hidden transition-all duration-300">
      <div
        onClick={onToggle}
        className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-xl bg-emerald-100 border border-emerald-200 text-emerald-700">
            <Coins className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-mono font-bold uppercase text-emerald-800 tracking-wider">
              Module 1 | Carbon Credit Conversion Engine
            </span>
            <h3 className="text-xl font-bold text-slate-900 mt-0.5">
              Sub-soil Tonnage to Mintable Carbon Credits
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Progress toward next sellable credit: <strong className="text-emerald-700">14.2 / 15.0 Tonnes</strong> (94% Complete)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="text-xs font-mono text-slate-500 block uppercase tracking-wider">Mintable Credits</span>
            <span className="text-2xl font-black font-mono text-emerald-600">{mintableCreditsCount} Credits</span>
          </div>
          <button className="p-2 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="p-6 border-t border-slate-200 space-y-6">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
            <div className="flex items-center gap-2">
              <Calculator className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <span className="font-bold text-slate-900 block">Global Equivalency Formula Standard:</span>
                <code className="text-emerald-800 font-mono text-xs font-bold">
                  {"1 Carbon Credit = 1 Tonne of CO2e"}
                </code>
              </div>
            </div>

            <span className="px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 font-mono border border-emerald-300 text-[11px] inline-block mt-2 font-bold uppercase">
              Verra and Gold Standard Compliant
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <span className="text-slate-500 font-mono uppercase text-[10px] tracking-wider">Tracked Sub-soil Tonnage</span>
              <div className="text-2xl font-black font-mono text-slate-900 mt-1">
                14.2 <span className="text-xs text-slate-500">Tonnes</span>
              </div>
              <span className="text-[10px] text-emerald-700 mt-1 block font-mono font-bold">Root-zone 30cm depth</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <span className="text-slate-500 font-mono uppercase text-[10px] tracking-wider">Mintable Carbon Credits</span>
              <div className="text-2xl font-black font-mono text-emerald-600 mt-1">
                14 <span className="text-xs text-slate-500">Credits</span>
              </div>
              <span className="text-[10px] text-slate-500 mt-1 block font-mono">14.2 Tonnes to 14 Credits</span>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
              <span className="text-emerald-900 font-mono uppercase text-[10px] tracking-wider font-bold">Gross Credit Revenue Valuation</span>
              <div className="text-2xl font-black font-mono text-emerald-700 mt-1">
                ₹35,000
              </div>
              <span className="text-[10px] text-emerald-800 mt-1 block font-mono font-bold">@ ₹2,500 per Carbon Credit</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div>
              <span className="text-xs font-bold text-slate-900 block uppercase tracking-wider">Mint Verified Credits to Blockchain Ledger</span>
              <span className="text-xs text-slate-600">
                Encrypted by ATECC608A private keys and registered on SIH Carbon Ledger.
              </span>
            </div>

            <button
              onClick={handleMintCredits}
              disabled={isMinting || isMinted}
              className={btnClass}
            >
              <Sparkles className="w-4 h-4" />
              <span>
                {isMinted
                  ? 'YES 14 CREDITS MINTED'
                  : isMinting
                  ? 'MINTING TO LEDGER...'
                  : 'MINT 14 CARBON CREDITS (₹35,000)'}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
