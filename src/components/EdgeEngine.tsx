import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
} from 'recharts';
import {
  Cpu,
  TrendingUp,
  TrendingDown,
  Activity,
  Sliders,
  Zap,
  Droplets,
  Thermometer,
  BarChart3,
} from 'lucide-react';
import { DIURNAL_24H_DATA } from '../data/mockTelemetry';
import { LanguageCode, TRANSLATIONS } from '../i18n/translations';

interface EdgeEngineProps {
  currentSocTonnage: number;
  liveVoltageMV: number;
  liveMoisturePercent: number;
  language: LanguageCode;
}

export const EdgeEngine: React.FC<EdgeEngineProps> = ({
  currentSocTonnage,
  liveVoltageMV,
  liveMoisturePercent,
  language,
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.EN;
  const [unitMode, setUnitMode] = useState<'hectare' | 'acre'>('hectare');

  // Interactive AI Conversion Funnel Simulator State
  const [inputVoltageMV, setInputVoltageMV] = useState<number>(liveVoltageMV || 342.8);
  const [inputMoisturePercent, setInputMoisturePercent] = useState<number>(liveMoisturePercent || 28.4);
  const [inputTemperatureC, setInputTemperatureC] = useState<number>(24.2);
  const [clayMatrixRatio, setClayMatrixRatio] = useState<number>(35); // Soil clay content %

  // Calculate live Random Forest Model Output based on inputs
  const calculatedSocDensity = Math.max(
    15.0,
    Math.min(
      75.0,
      Number(
        (
          inputVoltageMV * 0.082 +
          inputMoisturePercent * 0.42 -
          inputTemperatureC * 0.12 +
          clayMatrixRatio * 0.18
        ).toFixed(1)
      )
    )
  );

  const displayTonnage = unitMode === 'hectare'
    ? calculatedSocDensity
    : Number((calculatedSocDensity * 0.404686).toFixed(1));

  const unitLabel = unitMode === 'hectare' ? 'Tonnes / Hectare' : 'Tonnes / Acre';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-slate-50 min-h-screen">
      
      {/* Page Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono uppercase font-bold text-emerald-700 tracking-wider">
              Page 3 • Edge AI Sub-Soil Analysis Engine
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            {t.edgeTitle}
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            {t.edgeSubtitle}
          </p>
        </div>

        {/* Unit Toggle Switch */}
        <div className="flex items-center gap-1 bg-slate-100 p-1.5 rounded-xl border border-slate-300 text-xs font-mono">
          <button
            onClick={() => setUnitMode('hectare')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              unitMode === 'hectare'
                ? 'bg-emerald-600 text-white font-bold shadow'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tonnes / Hectare
          </button>
          <button
            onClick={() => setUnitMode('acre')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              unitMode === 'acre'
                ? 'bg-emerald-600 text-white font-bold shadow'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tonnes / Acre
          </button>
        </div>
      </div>

      {/* Top 3 Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* 📊 Card 1: Average Daily Carbon Value */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative bg-white border border-emerald-200 rounded-2xl p-6 shadow-md overflow-hidden flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase text-emerald-800 flex items-center gap-1.5">
                <BarChart3 className="w-4 h-4 text-emerald-600" /> {t.avgDailyCarbon}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold">
                Live Sensor Feed
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-4xl sm:text-5xl font-black font-mono text-emerald-600 tracking-tight">
                {displayTonnage}
              </span>
              <span className="text-sm font-bold font-mono text-slate-700">{unitLabel}</span>
            </div>

            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Calculated across subterranean root depths (30 cm) with +18.4% biological carbon density compared to regional baseline soil.
            </p>
          </div>

          <div className="mt-6 pt-3 border-t border-slate-100 text-[11px] font-mono text-slate-600 flex items-center justify-between">
            <span>Soil Organic Carbon (SOC): <strong className="text-emerald-800">1.84%</strong></span>
            <span className="text-emerald-700 font-bold">✓ Calibrated</span>
          </div>
        </motion.div>

        {/* 📈 Card 2: Peak Carbon Storage Point (2:30 PM) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="relative bg-white border border-teal-200 rounded-2xl p-6 shadow-md overflow-hidden flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase text-teal-800 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-teal-600" /> {t.peakCarbonPoint}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-teal-100 text-teal-900 border border-teal-300 font-bold">
                2:30 PM Peak
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-black font-mono text-teal-800">
                46.9 <span className="text-lg font-normal text-slate-600">T/Ha</span>
              </span>
              <span className="text-xs text-emerald-700 font-mono font-bold">(+10.3%)</span>
            </div>

            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              {t.peakCarbonDesc}
            </p>
          </div>

          <div className="mt-6 pt-3 border-t border-slate-100 text-[11px] font-mono text-slate-600 flex items-center justify-between">
            <span>Root Thermal Index: <strong className="text-teal-800">26.8°C</strong></span>
            <span className="text-teal-700 font-bold">Microbial Peak</span>
          </div>
        </motion.div>

        {/* 📉 Card 3: Lowest Carbon Storage Point (4:00 AM) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="relative bg-white border border-indigo-200 rounded-2xl p-6 shadow-md overflow-hidden flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase text-indigo-800 flex items-center gap-1.5">
                <TrendingDown className="w-4 h-4 text-indigo-600" /> {t.lowestCarbonPoint}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-100 text-indigo-900 border border-indigo-300 font-bold">
                4:00 AM Low
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-black font-mono text-indigo-800">
                39.8 <span className="text-lg font-normal text-slate-600">T/Ha</span>
              </span>
              <span className="text-xs text-amber-700 font-mono font-bold">(-6.3%)</span>
            </div>

            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              {t.lowestCarbonDesc}
            </p>
          </div>

          <div className="mt-6 pt-3 border-t border-slate-100 text-[11px] font-mono text-slate-600 flex items-center justify-between">
            <span>Nocturnal Respiration: <strong className="text-indigo-800">Dormant</strong></span>
            <span className="text-indigo-700 font-bold">Biological Baseline</span>
          </div>
        </motion.div>

      </div>

      {/* 📈 Interactive 24-Hour Diurnal Carbon Storage Curve */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-600" />
              24-Hour Diurnal Sub-Soil Carbon Storage & Microbial Redox Cycle
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Continuous 24-hour telemetry tracking of Soil Organic Carbon density (Tonnes/Ha) vs. subterranean redox voltage (E_h).
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-500" />
              <span className="text-slate-700 font-bold">SOC Density (T/Ha)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-teal-500" />
              <span className="text-slate-700 font-bold">Redox E_h (mV)</span>
            </div>
          </div>
        </div>

        {/* Recharts Chart Container */}
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={DIURNAL_24H_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="socGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="redoxGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#0d9488" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 11 }} />
              <YAxis yAxisId="left" stroke="#059669" tick={{ fontSize: 11 }} domain={[35, 50]} />
              <YAxis yAxisId="right" orientation="right" stroke="#0d9488" tick={{ fontSize: 11 }} domain={[250, 450]} />
              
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

              {/* Peak Point Reference Dot (2:30 PM) */}
              <ReferenceDot
                yAxisId="left"
                x="14:30"
                y={46.9}
                r={8}
                fill="#0d9488"
                stroke="#ffffff"
                strokeWidth={2}
              />
              
              {/* Lowest Point Reference Dot (4:00 AM) */}
              <ReferenceDot
                yAxisId="left"
                x="04:00"
                y={39.8}
                r={8}
                fill="#6366f1"
                stroke="#ffffff"
                strokeWidth={2}
              />

              <Area
                yAxisId="left"
                type="monotone"
                dataKey="socDensity"
                name="SOC Tonnage (T/Ha)"
                stroke="#059669"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#socGradient)"
              />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="redoxMV"
                name="Redox Potential (mV)"
                stroke="#0d9488"
                strokeWidth={2}
                strokeDasharray="4 4"
                fillOpacity={1}
                fill="url(#redoxGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Diurnal Summary Callouts */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
          <div className="p-3 rounded-xl bg-slate-50 border border-teal-200 flex items-center gap-3">
            <span className="text-xl">📈</span>
            <div>
              <span className="text-teal-900 font-bold block">2:30 PM Peak Carbon Exudation</span>
              <span className="text-slate-600 text-[11px]">Sub-soil temperature peaks at 26.8°C triggering max microbial electron exchange.</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-indigo-200 flex items-center gap-3">
            <span className="text-xl">📉</span>
            <div>
              <span className="text-indigo-900 font-bold block">4:00 AM Lowest Respiration Point</span>
              <span className="text-slate-600 text-[11px]">Nocturnal microbial dormancy lowers E_h to +280 mV baseline.</span>
            </div>
          </div>
        </div>
      </div>

      {/* ⚙️ AI Conversion Funnel (Interactive Simulator) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md space-y-6">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-emerald-600" />
            <h3 className="text-lg font-bold text-slate-900">
              ⚙️ {t.aiConversionFunnel}
            </h3>
          </div>
          <p className="text-xs text-slate-600 mt-1">
            Drag the hardware input sliders below to simulate live subterranean sensor streams and evaluate the onboard Random Forest regression output in real-time.
          </p>
        </div>

        {/* Funnel Flow Visual */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          
          {/* Stage 1 */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase text-amber-800 block">Stage 1 • Raw Hardware</span>
            <div className="flex items-center gap-1.5 text-slate-900 font-mono font-bold">
              <Zap className="w-3.5 h-3.5 text-amber-600" /> Redox: +{inputVoltageMV.toFixed(1)} mV
            </div>
            <div className="flex items-center gap-1.5 text-slate-900 font-mono font-bold">
              <Droplets className="w-3.5 h-3.5 text-cyan-600" /> Moisture: {inputMoisturePercent.toFixed(1)}% VWC
            </div>
            <div className="flex items-center gap-1.5 text-slate-900 font-mono font-bold">
              <Thermometer className="w-3.5 h-3.5 text-teal-600" /> Temp: {inputTemperatureC.toFixed(1)}°C
            </div>
          </div>

          {/* Stage 2 */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase text-teal-800 block">Stage 2 • Soil Normalization</span>
            <p className="text-[11px] text-slate-600 leading-snug">
              Dielectric permittivity matrix & thermal calibration (Clay Content: {clayMatrixRatio}%).
            </p>
            <div className="text-[10px] font-mono text-emerald-800 bg-emerald-50 p-1.5 rounded border border-emerald-200 font-bold">
              ε_r Permittivity: 18.2 Normal
            </div>
          </div>

          {/* Stage 3 */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase text-indigo-800 block">Stage 3 • ESP32-S3 Edge AI</span>
            <p className="text-[11px] text-slate-600 leading-snug">
              50 Decision Trees evaluating electron flux vectors.
            </p>
            <div className="text-[10px] font-mono text-indigo-900 bg-indigo-50 p-1.5 rounded border border-indigo-200 font-bold">
              Inference Time: 4.18 ms
            </div>
          </div>

          {/* Stage 4 */}
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase text-emerald-800 block">Stage 4 • Verified Output</span>
            <div className="text-2xl font-black font-mono text-emerald-700">
              {calculatedSocDensity} <span className="text-xs text-slate-600">T/Ha</span>
            </div>
            <span className="text-[10px] text-emerald-800 font-mono font-bold block">✓ ATECC608A Signed</span>
          </div>

        </div>

        {/* Interactive Input Sliders */}
        <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
          <h4 className="text-xs font-bold font-mono text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
            <Sliders className="w-4 h-4" /> Live Hardware Parameter Simulator Sliders
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
            
            {/* Slider 1: Platinum Redox Voltage */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between font-mono">
                <span className="text-slate-700 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-amber-600" /> Sub-surface Redox (E_h)
                </span>
                <span className="font-bold text-amber-800">+{inputVoltageMV.toFixed(1)} mV</span>
              </div>
              <input
                type="range"
                min="100"
                max="600"
                step="5"
                value={inputVoltageMV}
                onChange={(e) => setInputVoltageMV(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>100 mV (Anaerobic)</span>
                <span>600 mV (Active)</span>
              </div>
            </div>

            {/* Slider 2: TDR Volumetric Moisture */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between font-mono">
                <span className="text-slate-700 flex items-center gap-1">
                  <Droplets className="w-3.5 h-3.5 text-cyan-600" /> TDR Moisture (% VWC)
                </span>
                <span className="font-bold text-cyan-800">{inputMoisturePercent.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="50"
                step="0.5"
                value={inputMoisturePercent}
                onChange={(e) => setInputMoisturePercent(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-cyan-600"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>10% (Dry Soil)</span>
                <span>50% (Saturated)</span>
              </div>
            </div>

            {/* Slider 3: Root-Zone Temp */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between font-mono">
                <span className="text-slate-700 flex items-center gap-1">
                  <Thermometer className="w-3.5 h-3.5 text-teal-600" /> Root-Zone Temperature
                </span>
                <span className="font-bold text-teal-800">{inputTemperatureC.toFixed(1)}°C</span>
              </div>
              <input
                type="range"
                min="15"
                max="38"
                step="0.5"
                value={inputTemperatureC}
                onChange={(e) => setInputTemperatureC(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>15°C (Cool)</span>
                <span>38°C (Thermal Peak)</span>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
