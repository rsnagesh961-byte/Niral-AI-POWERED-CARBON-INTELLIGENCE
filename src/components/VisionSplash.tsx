import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Zap, Radio, Lock, Play } from 'lucide-react';
import { LanguageCode, TRANSLATIONS } from '../i18n/translations';

interface VisionSplashProps {
  onInitialize: () => void;
  isUnlocked: boolean;
  language: LanguageCode;
}

export const VisionSplash: React.FC<VisionSplashProps> = ({
  onInitialize,
  isUnlocked,
  language,
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.EN;
  const [morphRatio, setMorphRatio] = useState<number>(50); // 0 = 100% roots, 100 = 100% mesh

  return (
    <div className="relative min-h-[calc(100vh-8rem)] flex flex-col justify-between bg-slate-50 text-slate-900 overflow-hidden px-4 sm:px-6 lg:px-8 py-8">
      {/* Background Subtle Light Mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,_var(--tw-gradient-stops))] from-emerald-100/60 via-slate-50 to-slate-50 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,_var(--tw-gradient-stops))] from-teal-100/50 via-transparent to-transparent pointer-events-none" />

      {/* Top Banner Header */}
      <div className="relative z-10 max-w-5xl mx-auto text-center mt-2">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs sm:text-sm font-semibold mb-4 shadow-sm"
        >
          <Sparkles className="w-4 h-4 text-emerald-600 animate-pulse" />
          <span>SIH Subterranean Carbon Sensing Framework • Patent Pending</span>
        </motion.div>

        {/* Project Core Banner */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-slate-900 max-w-4xl mx-auto"
        >
          {t.visionBanner}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-4 text-base sm:text-xl text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed"
        >
          {t.visionSubtitle}
        </motion.p>
      </div>

      {/* Visual Animation: Interactive Morphing Split Screen (Root System <---> LoRa Mesh) */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative z-10 max-w-5xl mx-auto w-full my-6 rounded-2xl border border-emerald-200 bg-white p-4 sm:p-6 shadow-xl overflow-hidden"
      >
        {/* Interactive Split Header Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-800 font-mono">
              Visual Animation • Root Mycorrhizal Mesh → Digital LoRa Node Grid
            </h2>
          </div>

          {/* Morph Slider Control */}
          <div className="flex items-center gap-3 w-full sm:w-auto bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200 text-xs">
            <span className="text-amber-800 font-bold font-mono">🌱 Sub-soil Roots</span>
            <input
              type="range"
              min="0"
              max="100"
              value={morphRatio}
              onChange={(e) => setMorphRatio(Number(e.target.value))}
              className="w-28 sm:w-36 h-2 bg-slate-300 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
            <span className="text-teal-800 font-bold font-mono">📡 Digital Mesh</span>
          </div>
        </div>

        {/* Dynamic Canvas Container for Visual Split-Screen */}
        <div className="relative h-64 sm:h-80 w-full rounded-xl bg-slate-900 overflow-hidden border border-slate-300 flex items-center justify-center">
          
          {/* Background Grid Pattern */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(#10b981 1px, transparent 1px), linear-gradient(to right, #10b981 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Left Side: Natural Soil Root System */}
          <div
            className="absolute inset-y-0 left-0 transition-all duration-300 pointer-events-none flex items-center justify-center overflow-hidden"
            style={{ width: `${100 - morphRatio * 0.5}%` }}
          >
            <div className="relative w-full h-full bg-gradient-to-r from-amber-950/40 via-emerald-950/30 to-transparent p-6">
              <svg className="w-full h-full text-emerald-400" viewBox="0 0 500 300" fill="none">
                <path d="M 50 10 Q 80 80, 120 150 T 200 280" stroke="#10b981" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
                <path d="M 120 150 Q 160 180, 220 220" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
                <path d="M 80 80 Q 40 140, 30 250" stroke="#059669" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
                <path d="M 200 280 Q 250 290, 310 270" stroke="#047857" strokeWidth="2" strokeLinecap="round" opacity="0.6" />

                <circle cx="120" cy="150" r="8" fill="#10b981" className="animate-pulse" />
                <circle cx="80" cy="80" r="6" fill="#34d399" />
                <circle cx="200" cy="280" r="7" fill="#6ee7b7" />
                <circle cx="220" cy="220" r="5" fill="#a7f3d0" />

                <text x="135" y="155" fill="#34d399" fontSize="12" fontFamily="monospace" fontWeight="bold">C (SOC: 42.5 T/Ha)</text>
                <text x="90" y="75" fill="#a7f3d0" fontSize="10" fontFamily="monospace">Sub-surface Root Zone (30cm)</text>
              </svg>
            </div>
          </div>

          {/* Right Side: Glowing Digital LoRa Mesh Grid */}
          <div
            className="absolute inset-y-0 right-0 transition-all duration-300 pointer-events-none flex items-center justify-center overflow-hidden"
            style={{ width: `${50 + morphRatio * 0.5}%` }}
          >
            <div className="relative w-full h-full bg-gradient-to-l from-cyan-950/50 via-teal-950/30 to-transparent p-6">
              <svg className="w-full h-full text-cyan-400" viewBox="0 0 500 300" fill="none">
                <line x1="250" y1="50" x2="350" y2="120" stroke="#22d3ee" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="350" y1="120" x2="440" y2="220" stroke="#06b6d4" strokeWidth="2" />
                <line x1="350" y1="120" x2="280" y2="240" stroke="#0891b2" strokeWidth="2" strokeDasharray="2 2" />
                <line x1="440" y1="220" x2="480" y2="80" stroke="#38bdf8" strokeWidth="1.5" />

                <g className="animate-pulse">
                  <circle cx="350" cy="120" r="10" fill="#22d3ee" fillOpacity="0.3" stroke="#22d3ee" strokeWidth="2" />
                  <circle cx="350" cy="120" r="4" fill="#06b6d4" />
                </g>
                <circle cx="440" cy="220" r="7" fill="#38bdf8" />
                <circle cx="280" cy="240" r="6" fill="#0ea5e9" />
                <circle cx="480" cy="80" r="8" fill="#22d3ee" />

                <path d="M 350 120 M 330 100 A 28 28 0 0 1 370 100" stroke="#38bdf8" strokeWidth="2" fill="none" />
                <path d="M 350 120 M 320 90 A 42 42 0 0 1 380 90" stroke="#0ea5e9" strokeWidth="1.5" fill="none" opacity="0.6" />

                <text x="365" y="115" fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="bold">LoRaWAN Mesh Node #01</text>
                <text x="370" y="132" fill="#94a3b8" fontSize="10" fontFamily="monospace">ATECC608A Signed (P-256)</text>
              </svg>
            </div>
          </div>

          {/* Morph Center Divider */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 via-teal-300 to-cyan-400 shadow-[0_0_15px_#10b981] z-20"
            style={{ left: `${100 - morphRatio}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -left-3 w-7 h-7 rounded-full bg-slate-900 border-2 border-emerald-400 flex items-center justify-center text-[10px] text-emerald-300 font-mono font-bold shadow-lg">
              ↔
            </div>
          </div>

          {/* Overlay Floating Specs Badges */}
          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 z-10 pointer-events-none">
            <div className="px-2.5 py-1 rounded-lg bg-slate-900/90 border border-emerald-500/30 text-[11px] font-mono text-emerald-300 backdrop-blur-md flex items-center gap-1.5">
              <Zap className="w-3 h-3 text-emerald-400" />
              <span>Redox Sub-surface: +342.8 mV</span>
            </div>
            <div className="px-2.5 py-1 rounded-lg bg-slate-900/90 border border-cyan-500/30 text-[11px] font-mono text-cyan-300 backdrop-blur-md flex items-center gap-1.5">
              <Radio className="w-3 h-3 text-cyan-400" />
              <span>ESP32-S3 Vector AI Inference: 4.2ms</span>
            </div>
            <div className="px-2.5 py-1 rounded-lg bg-slate-900/90 border border-amber-500/30 text-[11px] font-mono text-amber-300 backdrop-blur-md flex items-center gap-1.5">
              <Lock className="w-3 h-3 text-amber-400" />
              <span>ATECC608A Encrypted Payload</span>
            </div>
          </div>

        </div>
      </motion.div>

      {/* Bottom Interactive Trigger Area */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="relative z-10 text-center mb-4"
      >
        <button
          onClick={onInitialize}
          className="group relative inline-flex items-center justify-center px-8 py-4 text-base sm:text-lg font-bold text-white rounded-2xl bg-emerald-600 hover:bg-emerald-700 shadow-xl shadow-emerald-600/25 hover:shadow-emerald-600/40 hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden"
        >
          {/* Pulsing Aura Ring */}
          <span className="absolute inset-0 rounded-2xl border-2 border-emerald-300 animate-ping opacity-30 pointer-events-none" />

          <div className="relative flex items-center gap-3 font-extrabold tracking-wide">
            <Play className="w-5 h-5 fill-current" />
            <span>{isUnlocked ? t.systemInitialized : t.initializeSystem}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
          </div>
        </button>

        <p className="mt-3 text-xs sm:text-sm text-slate-500 font-mono">
          {isUnlocked
            ? '✓ System Active • Unlocked Hardware Telemetry, AI Engine & UPI Hub'
            : 'Tap to initialize hardware handshakes, calibrate redox sensors & launch AI engine'}
        </p>
      </motion.div>
    </div>
  );
};
