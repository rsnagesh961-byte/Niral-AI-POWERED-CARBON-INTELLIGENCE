import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import {
  FileText,
  Volume2,
  Mic,
  TrendingUp,
  Award,
  DollarSign,
  Calendar,
  Sparkles,
  Layers,
  BarChart2,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';
import { LanguageCode, TRANSLATIONS } from '../i18n/translations';
import { speakWithProperPronunciation, stopSpeech } from '../utils/speechUtils';
import { CARBON_REPORT_NARRATION } from '../i18n/voiceNarrations';

interface CarbonReportProps {
  language: LanguageCode;
  onOpenVoiceAssistant: () => void;
}

// 30, 60, 90 day historical data sets
const TREND_DATA_30 = [
  { day: 'Day 1', soc: 38.2, credits: 10, cumulativeINR: 25000 },
  { day: 'Day 5', soc: 39.1, credits: 11, cumulativeINR: 27500 },
  { day: 'Day 10', soc: 40.0, credits: 11, cumulativeINR: 27500 },
  { day: 'Day 15', soc: 40.8, credits: 12, cumulativeINR: 30000 },
  { day: 'Day 20', soc: 41.5, credits: 13, cumulativeINR: 32500 },
  { day: 'Day 25', soc: 42.1, credits: 14, cumulativeINR: 35000 },
  { day: 'Day 30', soc: 42.5, credits: 14, cumulativeINR: 35000 },
];

const TREND_DATA_60 = [
  { day: 'Day 1', soc: 32.0, credits: 8, cumulativeINR: 20000 },
  { day: 'Day 10', soc: 34.5, credits: 9, cumulativeINR: 22500 },
  { day: 'Day 20', soc: 36.8, credits: 10, cumulativeINR: 25000 },
  { day: 'Day 30', soc: 38.5, credits: 11, cumulativeINR: 27500 },
  { day: 'Day 40', soc: 40.2, credits: 12, cumulativeINR: 30000 },
  { day: 'Day 50', soc: 41.8, credits: 13, cumulativeINR: 32500 },
  { day: 'Day 60', soc: 42.5, credits: 14, cumulativeINR: 35000 },
];

const TREND_DATA_90 = [
  { day: 'Day 1', soc: 28.5, credits: 6, cumulativeINR: 15000 },
  { day: 'Day 15', soc: 31.2, credits: 7, cumulativeINR: 17500 },
  { day: 'Day 30', soc: 34.0, credits: 9, cumulativeINR: 22500 },
  { day: 'Day 45', soc: 36.5, credits: 10, cumulativeINR: 25000 },
  { day: 'Day 60', soc: 39.0, credits: 12, cumulativeINR: 30000 },
  { day: 'Day 75', soc: 41.2, credits: 13, cumulativeINR: 32500 },
  { day: 'Day 90', soc: 42.5, credits: 14, cumulativeINR: 35000 },
];

const DEPTH_BREAKDOWN = [
  { depth: '0 - 15 cm (Topsoil)', soc: 18.5, percentage: 43.5, label: 'High Microbial Activity' },
  { depth: '15 - 30 cm (Root Zone)', soc: 16.2, percentage: 38.1, label: 'Optimal Mycorrhizal Growth' },
  { depth: '30 - 50 cm (Deep Subsoil)', soc: 7.8, percentage: 18.4, label: 'Long-term Sequestration' },
];

export const CarbonReport: React.FC<CarbonReportProps> = ({
  language,
  onOpenVoiceAssistant,
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.EN;
  const [timeframe, setTimeframe] = useState<'30' | '60' | '90'>('30');
  const [isReadingAloud, setIsReadingAloud] = useState(false);

  const getActiveTrendData = () => {
    if (timeframe === '60') return TREND_DATA_60;
    if (timeframe === '90') return TREND_DATA_90;
    return TREND_DATA_30;
  };

  // Text-to-Speech function to read report aloud with instant interrupt capability in all 7 languages
  const handleReadReportAloud = () => {
    if (isReadingAloud) {
      stopSpeech();
      setIsReadingAloud(false);
      return;
    }

    setIsReadingAloud(true);
    const speechText = CARBON_REPORT_NARRATION[language] || CARBON_REPORT_NARRATION.EN;

    speakWithProperPronunciation(speechText, language, {
      onStart: () => setIsReadingAloud(true),
      onEnd: () => setIsReadingAloud(false),
      onError: () => setIsReadingAloud(false),
    });
  };

  // Halt report speech if unmounting
  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-slate-50 min-h-screen">
      
      {/* Page Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono uppercase font-bold text-emerald-700 tracking-wider">
              Page 5 • Official Carbon Accounting Report
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            {t.reportTitle}
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            {t.reportSubtitle}
          </p>
        </div>

        {/* Top Controls: Read Aloud & Voice AI */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleReadReportAloud}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 shadow-sm ${
              isReadingAloud
                ? 'bg-amber-500 text-slate-950 animate-pulse'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            <Volume2 className="w-4 h-4" />
            <span>{isReadingAloud ? t.stopAudio : t.readAloud}</span>
          </button>

          <button
            onClick={onOpenVoiceAssistant}
            className="px-4 py-2.5 rounded-xl text-xs font-bold font-mono bg-slate-900 hover:bg-slate-800 text-white transition-all flex items-center gap-2 shadow-sm"
          >
            <Mic className="w-4 h-4 text-emerald-400" />
            <span>{t.askAiVoice}</span>
          </button>
        </div>
      </div>

      {/* Multilingual Voice Overview Callout Banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 p-6 rounded-2xl text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-emerald-200 text-xs font-mono font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-amber-300" /> {t.voiceOverviewTitle}
          </div>
          <p className="text-base sm:text-lg font-bold">
            "{t.reportSummaryText}"
          </p>
          <p className="text-xs text-emerald-100 font-mono">
            {t.verraCompliant} • ATECC608A Cryptographically Signed
          </p>
        </div>

        <button
          onClick={handleReadReportAloud}
          className="px-5 py-3 rounded-xl bg-white text-emerald-900 font-extrabold text-xs uppercase tracking-wider hover:bg-emerald-50 transition-colors shrink-0 shadow-md flex items-center gap-2"
        >
          <Volume2 className="w-4 h-4 text-emerald-700" />
          <span>{isReadingAloud ? t.stopAudio : t.speakReport}</span>
        </button>
      </div>

      {/* Top 4 Summary Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Metric 1: Total Carbon Stock */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 font-bold">
              <span>TOTAL CARBON STOCK</span>
              <Layers className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-3xl font-black font-mono text-emerald-700 mt-2">
              42.5 <span className="text-xs text-slate-500">T/Ha</span>
            </div>
            <p className="text-xs text-slate-600 mt-1">Subsoil 30cm root depth</p>
          </div>
          <div className="mt-4 pt-2 border-t border-slate-100 text-[11px] text-emerald-700 font-bold font-mono">
            +18.4% above baseline
          </div>
        </div>

        {/* Metric 2: Verified Carbon Credits */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 font-bold">
              <span>MINTED CREDITS</span>
              <Award className="w-4 h-4 text-teal-600" />
            </div>
            <div className="text-3xl font-black font-mono text-teal-700 mt-2">
              14 <span className="text-xs text-slate-500">Credits</span>
            </div>
            <p className="text-xs text-slate-600 mt-1">1 Credit = 1 Tonne CO2e</p>
          </div>
          <div className="mt-4 pt-2 border-t border-slate-100 text-[11px] text-teal-700 font-bold font-mono">
            Verra & Gold Standard
          </div>
        </div>

        {/* Metric 3: Gross Value */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 font-bold">
              <span>GROSS VALUE</span>
              <DollarSign className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-3xl font-black font-mono text-amber-700 mt-2">
              ₹35,000
            </div>
            <p className="text-xs text-slate-600 mt-1">@ ₹2,500 per credit</p>
          </div>
          <div className="mt-4 pt-2 border-t border-slate-100 text-[11px] text-amber-800 font-bold font-mono">
            14 Credits Sold
          </div>
        </div>

        {/* Metric 4: Net UPI Payout Received */}
        <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-300 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-emerald-900 font-bold">
              <span>NET UPI PAYOUT</span>
              <CheckCircle className="w-4 h-4 text-emerald-700" />
            </div>
            <div className="text-3xl font-black font-mono text-emerald-800 mt-2">
              ₹29,750
            </div>
            <p className="text-xs text-emerald-800 mt-1">After 15% platform fee</p>
          </div>
          <div className="mt-4 pt-2 border-t border-emerald-200 text-[11px] text-emerald-900 font-bold font-mono">
            ✓ Transferred to UPI
          </div>
        </div>

      </div>

      {/* Historical Carbon Sequestration Trends (30 / 60 / 90 Days) */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              {t.historicalTrends}
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Multi-day cumulative sub-soil organic carbon accumulation tracking.
            </p>
          </div>

          {/* Timeframe Selector Pills */}
          <div className="flex items-center gap-1 bg-slate-100 p-1.5 rounded-xl border border-slate-300 text-xs font-mono">
            <button
              onClick={() => setTimeframe('30')}
              className={`px-3.5 py-1.5 rounded-lg transition-all ${
                timeframe === '30'
                  ? 'bg-emerald-600 text-white font-bold shadow'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              {t.days30}
            </button>
            <button
              onClick={() => setTimeframe('60')}
              className={`px-3.5 py-1.5 rounded-lg transition-all ${
                timeframe === '60'
                  ? 'bg-emerald-600 text-white font-bold shadow'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              {t.days60}
            </button>
            <button
              onClick={() => setTimeframe('90')}
              className={`px-3.5 py-1.5 rounded-lg transition-all ${
                timeframe === '90'
                  ? 'bg-emerald-600 text-white font-bold shadow'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              {t.days90}
            </button>
          </div>
        </div>

        {/* Recharts Area Chart for Sequestration Trend */}
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={getActiveTrendData()} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="reportSocGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 11 }} />
              <YAxis stroke="#059669" tick={{ fontSize: 11 }} domain={[25, 50]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  borderColor: '#cbd5e1',
                  borderRadius: '12px',
                  color: '#0f172a',
                  fontSize: '12px',
                  fontFamily: 'monospace',
                }}
              />
              <Area
                type="monotone"
                dataKey="soc"
                name="Soil Carbon (T/Ha)"
                stroke="#059669"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#reportSocGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sub-soil Depth Breakdown & Target Deficit Tally */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Subsoil Depth Breakdown */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Layers className="w-5 h-5 text-teal-600" />
            {t.depthBreakdown}
          </h3>

          <div className="space-y-3">
            {DEPTH_BREAKDOWN.map((layer) => (
              <div key={layer.depth} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-slate-900">{layer.depth}</span>
                  <span className="text-emerald-700 font-bold">{layer.soc} T/Ha ({layer.percentage}%)</span>
                </div>

                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 rounded-full"
                    style={{ width: `${layer.percentage}%` }}
                  />
                </div>

                <span className="text-[10px] text-slate-500 font-mono block">
                  Status: {layer.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Credit Deficit & Annual Target Counter */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-600" />
              {t.creditDeficitCounter}
            </h3>

            <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-3">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-amber-900 font-bold">{t.targetTally}:</span>
                <span className="text-amber-900 font-black text-sm">20 Carbon Credits</span>
              </div>

              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-emerald-900 font-bold">{t.actualTally}:</span>
                <span className="text-emerald-800 font-black text-sm">14 Carbon Credits</span>
              </div>

              <div className="pt-2 border-t border-amber-200 flex justify-between items-center text-xs font-mono">
                <span className="text-amber-950 font-bold">{t.creditDeficit}:</span>
                <span className="text-amber-800 font-black text-base">6 Credits Deficit</span>
              </div>
            </div>

            <p className="text-xs text-slate-600 mt-3 leading-relaxed">
              Target deficit of 6 credits can be fulfilled through recommended cover cropping and biochar application over the next 45 days.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 text-white font-mono text-xs space-y-1">
            <span className="text-emerald-400 font-bold block">PROJECTED ANNUAL YIELD:</span>
            <span className="text-xl font-black text-emerald-300">₹50,000 / Hectare / Year</span>
            <span className="text-slate-400 text-[10px] block">Verified by SIH Sub-Soil Carbon Accounting Standard</span>
          </div>
        </div>

      </div>

    </div>
  );
};
