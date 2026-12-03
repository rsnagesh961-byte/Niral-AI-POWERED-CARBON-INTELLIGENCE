import React, { useState } from 'react';
import { Module1Conversion } from './Module1Conversion';
import { Module2Privacy } from './Module2Privacy';
import { Module3Settlement } from './Module3Settlement';
import { LanguageCode, TRANSLATIONS } from '../i18n/translations';

interface CommandHubProps {
  currentSocTonnage: number;
  onUpdateMintedCredits: (credits: number) => void;
  language: LanguageCode;
  mintedCredits: number;
}

export const CommandHub: React.FC<CommandHubProps> = ({
  onUpdateMintedCredits,
  language,
  mintedCredits,
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.EN;
  const [expandedModule, setExpandedModule] = useState<number | null>(1);

  const toggleModule = (moduleNum: number) => {
    setExpandedModule(expandedModule === moduleNum ? null : moduleNum);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-slate-50 min-h-screen">
      {/* Page Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono uppercase font-bold text-emerald-700 tracking-wider">
              Page 4 • Interactive Command Hub
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1 uppercase tracking-tight">
            {t.commandTitle}
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            {t.commandSubtitle}
          </p>
        </div>
      </div>

      {/* 3 Interactive Tap-to-Expand Modules */}
      <div className="space-y-6">
        <Module1Conversion
          isExpanded={expandedModule === 1}
          onToggle={() => toggleModule(1)}
          onUpdateMintedCredits={onUpdateMintedCredits}
          language={language}
        />

        <Module2Privacy
          isExpanded={expandedModule === 2}
          onToggle={() => toggleModule(2)}
          language={language}
        />

        <Module3Settlement
          isExpanded={expandedModule === 3}
          onToggle={() => toggleModule(3)}
          mintedCredits={mintedCredits}
          language={language}
        />
      </div>
    </div>
  );
};
