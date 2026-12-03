import React, { useState } from 'react';
import { Lock, Mic, Globe, Sparkles, Layers, Volume2, RotateCcw, Check } from 'lucide-react';
import { LanguageCode, TRANSLATIONS } from '../i18n/translations';
import { playLanguageChangeAnnouncement, LANGUAGE_CHANGE_ANNOUNCEMENTS } from '../utils/speechUtils';

interface NavbarProps {
  activePage: number;
  setActivePage: (page: number) => void;
  isUnlocked: boolean;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  isSimulating: boolean;
  setIsSimulating: (sim: boolean) => void;
  onOpenVoiceAssistant: () => void;
  onOpenJudgeToolkit?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  setActivePage,
  isUnlocked,
  language,
  setLanguage,
  isSimulating,
  setIsSimulating,
  onOpenVoiceAssistant,
  onOpenJudgeToolkit,
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.EN;
  const [isAnnouncing, setIsAnnouncing] = useState(false);

  const pages = [
    { id: 1, name: t.page1Name, shortName: 'Vision' },
    { id: 2, name: t.page8Name, shortName: 'Lab Testing' },
    { id: 3, name: t.page9Name, shortName: 'Satellite' },
    { id: 4, name: t.page10Name, shortName: '3D Twin' },
    { id: 5, name: t.page5Name, shortName: 'Report' },
    { id: 6, name: t.page6Name, shortName: 'Benchmark' },
    { id: 7, name: t.page7Name, shortName: 'Walkley-Black' },
    { id: 8, name: t.page2Name, shortName: 'Hardware' },
    { id: 9, name: t.page3Name, shortName: 'Edge AI' },
    { id: 10, name: t.page4Name, shortName: 'Command' },
  ];

  const languages: { code: LanguageCode; label: string; englishName: string; flag: string }[] = [
    { code: 'EN', label: 'English', englishName: 'English', flag: '🇬🇧' },
    { code: 'TA', label: 'தமிழ்', englishName: 'Tamil', flag: '🇮🇳' },
    { code: 'HI', label: 'हिंदी', englishName: 'Hindi', flag: '🇮🇳' },
    { code: 'UR', label: 'اردو', englishName: 'Urdu', flag: '🇵🇰' },
    { code: 'TE', label: 'తెలుగు', englishName: 'Telugu', flag: '🇮🇳' },
    { code: 'ML', label: 'മലയാളം', englishName: 'Malayalam', flag: '🇮🇳' },
    { code: 'KN', label: 'ಕನ್ನಡ', englishName: 'Kannada', flag: '🇮🇳' },
  ];

  const handleLanguageSelect = (code: LanguageCode) => {
    setLanguage(code);
    setIsAnnouncing(true);
    playLanguageChangeAnnouncement(code, {
      onStart: () => setIsAnnouncing(true),
      onEnd: () => setIsAnnouncing(false),
    });
    // Safety watchdog: ensure announcing state always resets cleanly
    setTimeout(() => setIsAnnouncing(false), 5000);
  };

  const handleHearAgain = () => {
    setIsAnnouncing(true);
    playLanguageChangeAnnouncement(language, {
      onStart: () => setIsAnnouncing(true),
      onEnd: () => setIsAnnouncing(false),
    });
    // Safety watchdog
    setTimeout(() => setIsAnnouncing(false), 5000);
  };

  const activeAnnouncement = LANGUAGE_CHANGE_ANNOUNCEMENTS[language] || LANGUAGE_CHANGE_ANNOUNCEMENTS.EN;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 text-slate-900 shadow-sm">
      
      {/* Top-Layer Prominent Multi-Language Selector Bar with Voiceover & Hear Again */}
      <div className="bg-slate-950 text-slate-100 py-1.5 px-3 sm:px-4 text-xs font-mono border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
          
          {/* Left Title with Interactive Hear Again Trigger & Quick English Return */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
              <Globe className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>🌐 {t.selectLanguage}:</span>
            </div>

            {/* Hear Announcement Again Button - NEVER DISABLED so user can replay anytime */}
            <button
              onClick={handleHearAgain}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm ${
                isAnnouncing
                  ? 'bg-emerald-500 text-slate-950 ring-2 ring-emerald-300 font-black shadow-emerald-500/50 animate-pulse'
                  : 'bg-emerald-950/90 hover:bg-emerald-900 text-emerald-300 border border-emerald-700/70 hover:text-white'
              }`}
              title={`${t.hearLanguageAgain} (${activeAnnouncement.englishLabel}) - Click to hear speech confirmation again`}
            >
              <Volume2 className={`w-3.5 h-3.5 shrink-0 ${isAnnouncing ? 'animate-bounce text-slate-950' : 'text-emerald-400'}`} />
              <span>{activeAnnouncement.againLabel}</span>
              {isAnnouncing && (
                <span className="flex items-center gap-0.5 ml-0.5">
                  <span className="w-1 h-2 bg-slate-950 rounded-full animate-pulse" />
                  <span className="w-1 h-3.5 bg-slate-950 rounded-full animate-pulse delay-75" />
                  <span className="w-1 h-2 bg-slate-950 rounded-full animate-pulse delay-150" />
                </span>
              )}
            </button>

            {/* Quick High-Contrast Return to English Button when in Tamil or any other language */}
            {language !== 'EN' && (
              <button
                onClick={() => handleLanguageSelect('EN')}
                className="px-3 py-1 rounded-lg text-xs font-black bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-300 hover:from-amber-300 hover:to-yellow-200 text-slate-950 flex items-center gap-1.5 shadow-md shadow-amber-400/20 transition-all cursor-pointer ring-2 ring-amber-500/60 active:scale-95"
                title="Immediately switch back to English / உடனடியாக ஆங்கிலத்திற்கு மாறவும்"
              >
                <RotateCcw className="w-3.5 h-3.5 text-slate-950 shrink-0" />
                <span>🇬🇧 Switch to English</span>
              </button>
            )}
          </div>

          {/* Right Language Pills */}
          <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap">
            {languages.map((l) => {
              const isSelected = language === l.code;
              const isEnglishPillAndNonEnglish = l.code === 'EN' && language !== 'EN';
              return (
                <button
                  key={l.code}
                  onClick={() => handleLanguageSelect(l.code)}
                  className={`px-2 sm:px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer select-none ${
                    isSelected
                      ? 'bg-emerald-500 text-slate-950 shadow-md ring-2 ring-emerald-300 font-black scale-105'
                      : isEnglishPillAndNonEnglish
                      ? 'bg-amber-400/20 text-amber-300 border border-amber-400/50 hover:bg-amber-400 hover:text-slate-950'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                  title={`${l.label} (${l.englishName}) - Click to switch and hear vocal announcement`}
                >
                  <span className="text-[11px]">{l.flag}</span>
                  <span>{l.label}</span>
                  {l.code !== 'EN' && <span className="text-[10px] opacity-75 font-normal">({l.englishName})</span>}
                  {isSelected && <Check className="w-3.5 h-3.5 text-slate-950 ml-0.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Navbar Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Identity */}
          <div
            onClick={() => setActivePage(1)}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-extrabold text-xl shadow-md group-hover:bg-emerald-700 transition-colors">
              C
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900 uppercase">
                  {t.appTitle}
                </h1>
              </div>
              <p className="text-[10px] text-slate-500 uppercase tracking-[0.15em] font-mono">
                {t.appSubtitle}
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden lg:flex items-center space-x-1 sm:space-x-2">
            {pages.map((p) => {
              const isActive = activePage === p.id;
              const isLocked = !isUnlocked && p.id > 1;

              return (
                <button
                  key={p.id}
                  onClick={() => {
                    if (!isLocked) setActivePage(p.id);
                  }}
                  disabled={isLocked}
                  className={`px-3 py-2 rounded-lg font-bold text-xs uppercase tracking-wider transition-all relative flex items-center gap-1 font-mono ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-md'
                      : isLocked
                      ? 'text-slate-400 opacity-50 cursor-not-allowed'
                      : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <span>{String(p.id).padStart(2, '0')}.</span>
                  <span>{p.name}</span>

                  {isLocked && (
                    <Lock className="w-3 h-3 text-slate-400 ml-0.5" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Controls & Voice Assistant Trigger */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Live Verification Suite Modal Trigger */}
            {onOpenJudgeToolkit && (
              <button
                onClick={onOpenJudgeToolkit}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 uppercase tracking-wider font-mono"
                title="Live Hardware & Cryptographic MRV Evaluation Suite"
              >
                <Layers className="w-4 h-4 text-emerald-200" />
                <span className="hidden sm:inline">⚡ Live Evaluation Suite</span>
                <span className="sm:hidden">⚡ Demos</span>
              </button>
            )}

            {/* AI Voice Assistant Mic Button */}
            <button
              onClick={onOpenVoiceAssistant}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs shadow-md hover:from-emerald-700 hover:to-teal-700 transition-all flex items-center gap-2 uppercase tracking-wider"
              title={t.voiceAssistant}
            >
              <Mic className="w-4 h-4 animate-pulse" />
              <span className="hidden sm:inline">{t.voiceAssistant}</span>
            </button>

            {/* Live Data Simulation Toggle */}
            <button
              onClick={() => setIsSimulating(!isSimulating)}
              title={isSimulating ? 'Pause Telemetry Simulation' : 'Resume Telemetry Simulation'}
              className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider border transition-colors ${
                isSimulating
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-slate-100 border-slate-300 text-slate-500'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isSimulating ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`} />
              <span>{isSimulating ? t.liveSimulation : t.paused}</span>
            </button>

          </div>

        </div>

        {/* Mobile Nav Tabs Overflow */}
        <div className="flex lg:hidden overflow-x-auto pb-2 space-x-1 border-t border-slate-100 pt-2">
          {pages.map((p) => {
            const isActive = activePage === p.id;
            const isLocked = !isUnlocked && p.id > 1;

            return (
              <button
                key={p.id}
                onClick={() => {
                  if (!isLocked) setActivePage(p.id);
                }}
                disabled={isLocked}
                className={`px-3 py-1.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-1 font-mono ${
                  isActive
                    ? 'bg-emerald-600 text-white'
                    : isLocked
                    ? 'text-slate-400 opacity-50 cursor-not-allowed'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>{String(p.id).padStart(2, '0')}.</span>
                <span>{p.shortName}</span>
                {isLocked && <Lock className="w-3 h-3 text-slate-400" />}
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
};
