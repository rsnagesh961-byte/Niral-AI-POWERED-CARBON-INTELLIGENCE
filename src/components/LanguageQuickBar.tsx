import React, { useState } from 'react';
import { Globe, Volume2, RotateCcw, Check, Sparkles } from 'lucide-react';
import { LanguageCode, TRANSLATIONS } from '../i18n/translations';
import { playLanguageChangeAnnouncement, LANGUAGE_CHANGE_ANNOUNCEMENTS } from '../utils/speechUtils';

interface LanguageQuickBarProps {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
}

export const LanguageQuickBar: React.FC<LanguageQuickBarProps> = ({
  language,
  setLanguage,
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.EN;
  const [isAnnouncing, setIsAnnouncing] = useState(false);
  const [isOpenMenu, setIsOpenMenu] = useState(false);

  const languages: { code: LanguageCode; label: string; englishName: string; flag: string }[] = [
    { code: 'EN', label: 'English', englishName: 'English', flag: '🇬🇧' },
    { code: 'TA', label: 'தமிழ்', englishName: 'Tamil', flag: '🇮🇳' },
    { code: 'HI', label: 'हिंदी', englishName: 'Hindi', flag: '🇮🇳' },
    { code: 'UR', label: 'اردو', englishName: 'Urdu', flag: '🇵🇰' },
    { code: 'TE', label: 'తెలుగు', englishName: 'Telugu', flag: '🇮🇳' },
    { code: 'ML', label: 'മലയാളം', englishName: 'Malayalam', flag: '🇮🇳' },
    { code: 'KN', label: 'ಕನ್ನಡ', englishName: 'Kannada', flag: '🇮🇳' },
  ];

  const handleSwitchLanguage = (code: LanguageCode) => {
    setLanguage(code);
    setIsAnnouncing(true);
    playLanguageChangeAnnouncement(code, {
      onStart: () => setIsAnnouncing(true),
      onEnd: () => setIsAnnouncing(false),
    });
    setTimeout(() => setIsAnnouncing(false), 5000);
    setIsOpenMenu(false);
  };

  const handleHearAgain = () => {
    setIsAnnouncing(true);
    playLanguageChangeAnnouncement(language, {
      onStart: () => setIsAnnouncing(true),
      onEnd: () => setIsAnnouncing(false),
    });
    setTimeout(() => setIsAnnouncing(false), 5000);
  };

  const currentAnnouncement = LANGUAGE_CHANGE_ANNOUNCEMENTS[language] || LANGUAGE_CHANGE_ANNOUNCEMENTS.EN;

  return (
    <aside aria-label="Language & Voice Controller" className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 pointer-events-auto">
      {/* Dropdown Menu when user taps Globe/Language pill */}
      {isOpenMenu && (
        <div className="bg-slate-900 text-white rounded-2xl border border-slate-700 shadow-2xl p-3 mb-1 w-72 space-y-2 animate-fadeIn backdrop-blur-xl">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs font-mono font-bold text-slate-300">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <Globe className="w-3.5 h-3.5" />
              <span>{t.selectLanguage}</span>
            </span>
            <button
              onClick={() => setIsOpenMenu(false)}
              className="text-slate-400 hover:text-white px-1 text-sm font-bold"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-1 gap-1 max-h-60 overflow-y-auto pr-1">
            {languages.map((l) => {
              const isSelected = language === l.code;
              return (
                <button
                  key={l.code}
                  onClick={() => handleSwitchLanguage(l.code)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-mono transition-all text-left cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-600 text-white font-bold shadow-md ring-1 ring-emerald-400'
                      : 'bg-slate-800/80 hover:bg-slate-700 text-slate-200'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>{l.flag}</span>
                    <span className="font-bold">{l.label}</span>
                    <span className="text-[10px] text-slate-400">({l.englishName})</span>
                  </span>
                  {isSelected && <Check className="w-4 h-4 text-white" />}
                </button>
              );
            })}
          </div>

          {/* Quick Return to English option inside popup */}
          {language !== 'EN' && (
            <button
              onClick={() => handleSwitchLanguage('EN')}
              className="w-full mt-2 py-2 px-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-mono font-black text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer ring-2 ring-amber-400/50"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-950 shrink-0" />
              <span>🇬🇧 {t.switchToEnglishQuick}</span>
            </button>
          )}
        </div>
      )}

      {/* Main Persistent Floating Control Pill */}
      <div className="flex items-center gap-1.5 bg-slate-900/95 backdrop-blur-md border border-slate-700 text-white p-1.5 rounded-2xl shadow-2xl">
        
        {/* Rapid "Return to English" button whenever in Tamil or any other language */}
        {language !== 'EN' && (
          <button
            onClick={() => handleSwitchLanguage('EN')}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black font-mono text-xs flex items-center gap-1.5 shadow-md shadow-amber-400/30 transition-all cursor-pointer ring-2 ring-amber-400/60 active:scale-95 animate-pulse"
            title="Immediately switch back to English with voiceover / ஆங்கிலத்திற்கு மாறவும்"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-950 shrink-0" />
            <span>🇬🇧 English</span>
          </button>
        )}

        {/* Current Active Language Pill Toggle */}
        <button
          onClick={() => setIsOpenMenu(!isOpenMenu)}
          className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-mono text-xs font-bold flex items-center gap-2 transition-colors border border-slate-700 cursor-pointer"
          title="Change language"
        >
          <Globe className="w-3.5 h-3.5 text-emerald-400" />
          <span>{currentAnnouncement.nameInLanguage}</span>
          <span className="text-[10px] text-emerald-300 font-normal">({language})</span>
        </button>

        {/* Hear Language Announcement Again Button - NEVER DISABLED so user can re-hear anytime */}
        <button
          onClick={handleHearAgain}
          className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm ${
            isAnnouncing
              ? 'bg-emerald-500 text-slate-950 ring-2 ring-emerald-300 shadow-md font-black animate-pulse'
              : 'bg-emerald-600/90 hover:bg-emerald-600 text-white'
          }`}
          title={`${currentAnnouncement.againLabel} - Play vocal confirmation in ${currentAnnouncement.englishLabel}`}
        >
          <Volume2 className={`w-3.5 h-3.5 shrink-0 ${isAnnouncing ? 'animate-bounce text-slate-950' : 'text-white'}`} />
          <span className="hidden sm:inline">{currentAnnouncement.againLabel}</span>
          <span className="sm:hidden">🔊</span>
        </button>
      </div>
    </aside>
  );
};
