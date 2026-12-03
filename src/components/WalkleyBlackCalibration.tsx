import React, { useState, useEffect } from 'react';
import {
  FlaskConical,
  Calculator,
  Cpu,
  TrendingUp,
  Award,
  Volume2,
  VolumeX,
  Sparkles,
  CheckCircle2,
  TestTube,
  Layers,
  ShieldCheck,
  Zap,
  ArrowRight,
  Database,
  FileCheck,
  Activity,
  Info,
  Boxes,
  Beaker,
  ZoomIn,
} from 'lucide-react';
import { LanguageCode, TRANSLATIONS } from '../i18n/translations';
import { speakWithProperPronunciation, stopSpeech as stopSpeechUtil } from '../utils/speechUtils';
import { WALKLEY_BLACK_NARRATION } from '../i18n/voiceNarrations';
import { useInstantMediaUrl } from '../utils/mediaPreloader';

// Authentic Walkley-Black (WB) Laboratory Testing Method Photographs
import wbSoilPrepUrl from '../assets/images/wb_soil_prep_1790764202435.jpg';
import wbAcidDigestionUrl from '../assets/images/wb_acid_digestion_1790764172895.jpg';
import wbColorSequenceUrl from '../assets/images/wb_color_sequence_1790764187341.jpg';
import wbTitrationBuretteUrl from '../assets/images/wb_titration_burette_1790764153182.jpg';

interface WalkleyBlackCalibrationProps {
  language: LanguageCode;
  onNavigateTo3D?: () => void;
}

export const WalkleyBlackCalibration: React.FC<WalkleyBlackCalibrationProps> = ({ language, onNavigateTo3D }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.EN;

  const instantSoilPrepUrl = useInstantMediaUrl(wbSoilPrepUrl);
  const instantAcidDigestionUrl = useInstantMediaUrl(wbAcidDigestionUrl);
  const instantColorSequenceUrl = useInstantMediaUrl(wbColorSequenceUrl);
  const instantTitrationBuretteUrl = useInstantMediaUrl(wbTitrationBuretteUrl);

  // Interactive Calculator State
  const [blankVol, setBlankVol] = useState<number>(20.0);
  const [sampleVol, setSampleVol] = useState<number>(14.2);
  const [normality, setNormality] = useState<number>(0.50);
  const [soilWeight, setSoilWeight] = useState<number>(1.00);
  const [bulkDensity, setBulkDensity] = useState<number>(1.30);
  const [samplingDepth, setSamplingDepth] = useState<number>(30);

  // Speech State
  const [isReadingReport, setIsReadingReport] = useState<boolean>(false);

  // Calculate % SOC
  // Formula: % SOC = [ (B - S) * N * 0.003 * 100 / W ] * 1.33
  const rawDifference = Math.max(0, blankVol - sampleVol);
  const socPercentage = ((rawDifference * normality * 0.003 * 100) / soilWeight) * 1.33;
  
  // Convert % SOC to Carbon Stock (Tonnes/Ha)
  // Formula: Tonnes/Ha = % SOC * Bulk Density (g/cm3) * Depth (cm) * 100
  const carbonStockTonnesPerHa = socPercentage * bulkDensity * samplingDepth;

  // Speech Helper
  const speakText = (text: string, onEndCallback?: () => void) => {
    speakWithProperPronunciation(text, language, {
      onEnd: () => {
        if (onEndCallback) onEndCallback();
      },
      onError: () => {
        if (onEndCallback) onEndCallback();
      },
    });
  };

  const stopSpeech = () => {
    stopSpeechUtil();
    setIsReadingReport(false);
  };

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, [language]);

  const handleToggleVoiceReport = () => {
    if (isReadingReport) {
      stopSpeech();
      return;
    }

    setIsReadingReport(true);
    const reportScript = WALKLEY_BLACK_NARRATION[language] || WALKLEY_BLACK_NARRATION.EN;

    speakText(reportScript, () => {
      setIsReadingReport(false);
    });
  };

  // Health / SOC Status Badge
  const getSocStatusBadge = (soc: number) => {
    if (soc < 0.50) {
      return {
        label: 'Low Carbon (< 0.50%)',
        color: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      };
    } else if (soc <= 1.50) {
      return {
        label: 'Optimal Soil Health (0.50% - 1.50%)',
        color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      };
    } else {
      return {
        label: 'Rich Carbon Stock (> 1.50%)',
        color: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
      };
    }
  };

  const socBadge = getSocStatusBadge(socPercentage);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Page Header */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-50 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-bold font-mono uppercase tracking-wider">
              <Award className="w-4 h-4 text-cyan-600" />
              <span>Page 07 | Chemical Ground-Truth Calibration</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {t.walkleyTitle}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t.walkleySubtitle}
            </p>
          </div>

          {/* Voice Action Button */}
          <button
            onClick={handleToggleVoiceReport}
            className={`px-6 py-4 rounded-xl font-extrabold text-sm shadow-md transition-all flex items-center justify-center gap-3 font-mono uppercase tracking-wider whitespace-nowrap shrink-0 ${
              isReadingReport
                ? 'bg-amber-500 hover:bg-amber-600 text-slate-950 animate-pulse'
                : 'bg-cyan-600 hover:bg-cyan-700 text-white hover:shadow-lg'
            }`}
          >
            {isReadingReport ? (
              <>
                <VolumeX className="w-5 h-5" />
                <span>Stop Voice Report</span>
              </>
            ) : (
              <>
                <Volume2 className="w-5 h-5 animate-bounce" />
                <span>🔊 {t.readOutWalkleyBtn}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* The Walkley-Black Chemical Formula Showcase Card */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl border border-slate-700 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-700/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-cyan-500/20 text-cyan-400 rounded-xl border border-cyan-500/30">
              <FlaskConical className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <span>{t.formulaCardTitle}</span>
              </h2>
              <p className="text-xs text-slate-400">
                Wet Oxidation using Potassium Dichromate (K₂Cr₂O₇) & H₂SO₄ Titrated with Ferrous Ammonium Sulfate (FeSO₄)
              </p>
            </div>
          </div>

          <div className="bg-cyan-500/10 border border-cyan-500/30 px-3 py-1.5 rounded-xl text-cyan-300 text-xs font-mono font-bold flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-cyan-400" />
            <span>IPCC & ICAR/TNAU Standard</span>
          </div>
        </div>

        {/* Display The Mathematical Equation */}
        <div className="bg-slate-950/80 border border-cyan-500/40 rounded-2xl p-6 text-center space-y-4 shadow-inner">
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest font-bold">
            Master Soil Organic Carbon (% SOC) Formula
          </div>
          
          <div className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white font-mono tracking-wide py-2 overflow-x-auto">
            <span className="text-cyan-300">% SOC</span> = 
            <span className="text-amber-300 font-serif px-2">[ (B - S) × N × 0.003 × 100 ]</span> 
            / <span className="text-emerald-300">W</span> 
            × <span className="text-purple-300">1.33</span>
          </div>

          <p className="text-xs text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Where <span className="text-amber-300 font-bold">B</span> and <span className="text-amber-300 font-bold">S</span> are FeSO₄ titration volumes for blank and soil samples in mL, 
            <span className="text-cyan-300 font-bold"> N</span> is solution normality (~0.5 N), 
            <span className="text-emerald-300 font-bold"> W</span> is dry soil weight in grams (1.0g), 
            <span className="text-slate-300 font-bold"> 0.003</span> is carbon milliequivalent weight (12 g/mol / 4000), and 
            <span className="text-purple-300 font-bold"> 1.33</span> is the Walkley-Black recovery correction factor (accounting for ~77% incomplete oxidation).
          </p>
        </div>

        {/* Term Breakdown Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2 font-mono text-xs">
          <div className="bg-slate-800/80 border border-slate-700 p-3 rounded-xl space-y-1">
            <div className="text-amber-400 font-bold text-sm">B = Blank Vol</div>
            <div className="text-slate-400 text-[11px]">FeSO₄ used in blank titration (mL)</div>
          </div>
          <div className="bg-slate-800/80 border border-slate-700 p-3 rounded-xl space-y-1">
            <div className="text-amber-400 font-bold text-sm">S = Sample Vol</div>
            <div className="text-slate-400 text-[11px]">FeSO₄ used in soil sample (mL)</div>
          </div>
          <div className="bg-slate-800/80 border border-slate-700 p-3 rounded-xl space-y-1">
            <div className="text-cyan-400 font-bold text-sm">N = Normality</div>
            <div className="text-slate-400 text-[11px]">FeSO₄ solution normality (~0.5 N)</div>
          </div>
          <div className="bg-slate-800/80 border border-slate-700 p-3 rounded-xl space-y-1">
            <div className="text-emerald-400 font-bold text-sm">W = Soil Weight</div>
            <div className="text-slate-400 text-[11px]">Dry soil sample mass (typically 1.0 g)</div>
          </div>
          <div className="bg-slate-800/80 border border-slate-700 p-3 rounded-xl space-y-1">
            <div className="text-slate-300 font-bold text-sm">0.003 = C-mEq</div>
            <div className="text-slate-400 text-[11px]">12 g/mol carbon / 4000 meq</div>
          </div>
          <div className="bg-slate-800/80 border border-slate-700 p-3 rounded-xl space-y-1">
            <div className="text-purple-400 font-bold text-sm">1.33 = Factor</div>
            <div className="text-slate-400 text-[11px]">Walkley-Black ~77% recovery factor</div>
          </div>
        </div>
      </div>

      {/* Interactive Titration & Carbon Stock Calculator */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-100 text-emerald-700 rounded-xl">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <span>{t.calcTitle}</span>
              </h2>
              <p className="text-xs text-slate-500">
                Adjust titration volumes, soil sample weight, bulk density, and depth to calculate % SOC and total carbon stock per hectare.
              </p>
            </div>
          </div>

          <div className="bg-slate-100 px-3 py-1.5 rounded-lg text-slate-700 text-xs font-mono font-bold flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>Interactive Simulator</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-5">
            {/* Blank Titration B */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-700 font-bold">{t.blankTitrationLabel}:</span>
                <span className="text-slate-900 font-extrabold bg-slate-100 px-3 py-1 rounded-md border border-slate-200">
                  {blankVol.toFixed(1)} mL
                </span>
              </div>
              <input
                type="range"
                min="10.0"
                max="30.0"
                step="0.1"
                value={blankVol}
                onChange={(e) => setBlankVol(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-cyan-600"
              />
            </div>

            {/* Sample Titration S */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-700 font-bold">{t.sampleTitrationLabel}:</span>
                <span className="text-slate-900 font-extrabold bg-slate-100 px-3 py-1 rounded-md border border-slate-200">
                  {sampleVol.toFixed(1)} mL
                </span>
              </div>
              <input
                type="range"
                min="1.0"
                max="25.0"
                step="0.1"
                value={sampleVol}
                onChange={(e) => setSampleVol(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Normality N */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-700 font-bold">{t.normalityLabel}:</span>
                  <span className="text-slate-900 font-bold">{normality.toFixed(2)} N</span>
                </div>
                <input
                  type="range"
                  min="0.10"
                  max="1.00"
                  step="0.05"
                  value={normality}
                  onChange={(e) => setNormality(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
              </div>

              {/* Soil Weight W */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-700 font-bold">{t.soilWeightLabel}:</span>
                  <span className="text-slate-900 font-bold">{soilWeight.toFixed(2)} g</span>
                </div>
                <input
                  type="range"
                  min="0.50"
                  max="3.00"
                  step="0.10"
                  value={soilWeight}
                  onChange={(e) => setSoilWeight(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-100">
              {/* Bulk Density */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-700 font-bold">{t.bulkDensityLabel}:</span>
                  <span className="text-slate-900 font-bold">{bulkDensity.toFixed(2)} g/cm³</span>
                </div>
                <input
                  type="range"
                  min="0.80"
                  max="1.80"
                  step="0.05"
                  value={bulkDensity}
                  onChange={(e) => setBulkDensity(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-cyan-600"
                />
              </div>

              {/* Depth */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-700 font-bold">{t.depthLabel}:</span>
                  <span className="text-slate-900 font-bold">{samplingDepth} cm</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="60"
                  step="5"
                  value={samplingDepth}
                  onChange={(e) => setSamplingDepth(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
              </div>
            </div>
          </div>

          {/* Results Column */}
          <div className="lg:col-span-5 bg-slate-900 rounded-2xl p-6 text-white space-y-6 shadow-md border border-slate-800">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-mono text-slate-400 uppercase font-bold">Calculation Output</span>
              <span className={`text-[11px] font-mono font-bold px-2.5 py-1 rounded-full border ${socBadge.color}`}>
                {socBadge.label}
              </span>
            </div>

            {/* SOC % Display */}
            <div className="space-y-1">
              <div className="text-xs font-mono text-cyan-400 uppercase font-bold">
                {t.calculatedSocPercent}
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono tracking-tight">
                {socPercentage.toFixed(2)}%
              </div>
              <p className="text-[11px] text-slate-400">
                Determined via Walkley-Black Titration [(B-S) = {rawDifference.toFixed(1)} mL]
              </p>
            </div>

            {/* Total Carbon Stock Display */}
            <div className="space-y-1 bg-slate-800/80 border border-slate-700 p-4 rounded-xl">
              <div className="text-xs font-mono text-emerald-400 uppercase font-bold">
                {t.calculatedCarbonStock}
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-300 font-mono tracking-tight">
                {carbonStockTonnesPerHa.toFixed(2)} <span className="text-sm text-slate-400">Tonnes/Ha</span>
              </div>
              <p className="text-[10px] text-slate-400 font-mono">
                Formula: % SOC × {bulkDensity.toFixed(2)} g/cm³ × {samplingDepth}cm × 100
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Step System Implementation Flow */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <h3 className="text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Cpu className="w-5 h-5 text-cyan-600" />
            <span>{t.implementationStepsTitle}</span>
          </h3>
          <p className="text-xs text-slate-500">
            How our platform bridges ICAR chemical lab ground truth with continuous 24/7 subterranean Edge AI sensing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Step 1 */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3 relative flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-xl bg-cyan-100 text-cyan-800 font-mono font-extrabold text-sm flex items-center justify-center">
                01
              </div>
              <h4 className="font-extrabold text-slate-900 text-base">{t.step1Title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{t.step1Desc}</p>
            </div>
            <div className="pt-3 border-t border-slate-200/80 text-[11px] font-mono text-cyan-700 font-bold flex items-center gap-1">
              <TestTube className="w-3.5 h-3.5" />
              <span>Day 0 Baseline Benchmark</span>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3 relative flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 font-mono font-extrabold text-sm flex items-center justify-center">
                02
              </div>
              <h4 className="font-extrabold text-slate-900 text-base">{t.step2Title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{t.step2Desc}</p>
            </div>
            <div className="pt-3 border-t border-slate-200/80 text-[11px] font-mono text-emerald-700 font-bold flex items-center gap-1">
              <Cpu className="w-3.5 h-3.5" />
              <span>Random Forest ML Model</span>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3 relative flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 font-mono font-extrabold text-sm flex items-center justify-center">
                03
              </div>
              <h4 className="font-extrabold text-slate-900 text-base">{t.step3Title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{t.step3Desc}</p>
            </div>
            <div className="pt-3 border-t border-slate-200/80 text-[11px] font-mono text-amber-700 font-bold flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" />
              <span>Saves ₹25+ Lakhs/Year</span>
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3 relative flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-800 font-mono font-extrabold text-sm flex items-center justify-center">
                04
              </div>
              <h4 className="font-extrabold text-slate-900 text-base">{t.step4Title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{t.step4Desc}</p>
            </div>
            <div className="pt-3 border-t border-slate-200/80 text-[11px] font-mono text-purple-700 font-bold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>ITC, Tata, Reliance Approved</span>
            </div>
          </div>
        </div>
      </div>

      {/* Point-by-Point Slide Content Bullet Cards */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <h3 className="text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-600" />
            <span>Slide / App Page Key Highlights</span>
          </h3>
          <p className="text-xs text-slate-500">
            Summary points for presentation slides and technical verifier documentation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Bullet 1 */}
          <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2 hover:border-cyan-300 transition-all">
            <div className="flex items-center gap-2 font-extrabold text-slate-900 text-sm">
              <span className="p-1.5 bg-cyan-100 text-cyan-700 rounded-lg">🧪</span>
              <span>{t.slideBullet1Title}</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t.slideBullet1Desc}
            </p>
          </div>

          {/* Bullet 2 */}
          <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2 hover:border-emerald-300 transition-all">
            <div className="flex items-center gap-2 font-extrabold text-slate-900 text-sm">
              <span className="p-1.5 bg-emerald-100 text-emerald-700 rounded-lg">🧮</span>
              <span>{t.slideBullet2Title}</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t.slideBullet2Desc}
            </p>
          </div>

          {/* Bullet 3 */}
          <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2 hover:border-purple-300 transition-all">
            <div className="flex items-center gap-2 font-extrabold text-slate-900 text-sm">
              <span className="p-1.5 bg-purple-100 text-purple-700 rounded-lg">🧠</span>
              <span>{t.slideBullet3Title}</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t.slideBullet3Desc}
            </p>
          </div>

          {/* Bullet 4 */}
          <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2 hover:border-amber-300 transition-all">
            <div className="flex items-center gap-2 font-extrabold text-slate-900 text-sm">
              <span className="p-1.5 bg-amber-100 text-amber-700 rounded-lg">📉</span>
              <span>{t.slideBullet4Title}</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t.slideBullet4Desc}
            </p>
          </div>

          {/* Bullet 5 */}
          <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2 hover:border-blue-300 transition-all lg:col-span-2">
            <div className="flex items-center gap-2 font-extrabold text-slate-900 text-sm">
              <span className="p-1.5 bg-blue-100 text-blue-700 rounded-lg">📜</span>
              <span>{t.slideBullet5Title}</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t.slideBullet5Desc}
            </p>
          </div>
        </div>

        {/* Walkley-Black (WB) Photographic Testing Method Gallery Preview Card */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-800 text-white space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                <FlaskConical className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-mono font-bold text-sm text-white flex items-center gap-2">
                  <span>Authentic Walkley-Black (WB) Laboratory Testing Method</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                    Real Lab Photos
                  </span>
                </h4>
                <p className="text-xs text-slate-400 font-mono">
                  Official ICAR & ISO 14235 wet chemical soil carbon testing protocol
                </p>
              </div>
            </div>

            {onNavigateTo3D && (
              <button
                onClick={onNavigateTo3D}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-md self-start sm:self-auto cursor-pointer"
              >
                <FlaskConical className="w-4 h-4 text-emerald-200" />
                <span>Open WB Lab Testing Method in Slide 02</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* 4 Authentic WB Stage Photo Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-1">
            
            {/* Stage 1 */}
            <div
              onClick={onNavigateTo3D}
              className="group cursor-pointer rounded-xl bg-slate-900/80 border border-slate-800 hover:border-emerald-400/60 p-3 space-y-2.5 transition-all"
            >
              <div className="aspect-[16/9] rounded-lg overflow-hidden bg-black border border-slate-700 relative">
                <img
                  src={instantSoilPrepUrl}
                  alt="Stage 1: Sieving & Weighing"
                  loading="eager"
                  decoding="sync"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-2 left-2 text-[10px] font-mono font-bold bg-slate-950/80 text-amber-300 px-1.5 py-0.5 rounded border border-slate-700">
                  Step 01
                </span>
              </div>
              <div className="space-y-1">
                <h5 className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors">
                  0.2mm Sieving & Weighing
                </h5>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-snug">
                  Agate mortar grinding, 0.2mm brass sieve & 4-decimal analytical balance (1.0000g).
                </p>
              </div>
            </div>

            {/* Stage 2 */}
            <div
              onClick={onNavigateTo3D}
              className="group cursor-pointer rounded-xl bg-slate-900/80 border border-slate-800 hover:border-rose-400/60 p-3 space-y-2.5 transition-all"
            >
              <div className="aspect-[16/9] rounded-lg overflow-hidden bg-black border border-slate-700 relative">
                <img
                  src={instantAcidDigestionUrl}
                  alt="Stage 2: Exothermic Digestion"
                  loading="eager"
                  decoding="sync"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-2 left-2 text-[10px] font-mono font-bold bg-slate-950/80 text-rose-300 px-1.5 py-0.5 rounded border border-slate-700">
                  Step 02
                </span>
              </div>
              <div className="space-y-1">
                <h5 className="text-xs font-bold text-white group-hover:text-rose-300 transition-colors">
                  K₂Cr₂O₇ + H₂SO₄ Digestion
                </h5>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-snug">
                  Exothermic heat of dilution spikes to ~120°C, digesting active carbon into CO₂.
                </p>
              </div>
            </div>

            {/* Stage 3 */}
            <div
              onClick={onNavigateTo3D}
              className="group cursor-pointer rounded-xl bg-slate-900/80 border border-slate-800 hover:border-purple-400/60 p-3 space-y-2.5 transition-all"
            >
              <div className="aspect-[16/9] rounded-lg overflow-hidden bg-black border border-slate-700 relative">
                <img
                  src={instantColorSequenceUrl}
                  alt="Stage 3: Indicator Addition"
                  loading="eager"
                  decoding="sync"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-2 left-2 text-[10px] font-mono font-bold bg-slate-950/80 text-purple-300 px-1.5 py-0.5 rounded border border-slate-700">
                  Step 03
                </span>
              </div>
              <div className="space-y-1">
                <h5 className="text-xs font-bold text-white group-hover:text-purple-300 transition-colors">
                  H₃PO₄ + Indicator Transition
                </h5>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-snug">
                  Quenching with 200mL H₂O, complexing Fe³⁺, and adding diphenylamine (inky violet).
                </p>
              </div>
            </div>

            {/* Stage 4 */}
            <div
              onClick={onNavigateTo3D}
              className="group cursor-pointer rounded-xl bg-slate-900/80 border border-slate-800 hover:border-emerald-400/60 p-3 space-y-2.5 transition-all"
            >
              <div className="aspect-[16/9] rounded-lg overflow-hidden bg-black border border-slate-700 relative">
                <img
                  src={instantTitrationBuretteUrl}
                  alt="Stage 4: FAS Titration Endpoint"
                  loading="eager"
                  decoding="sync"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-2 left-2 text-[10px] font-mono font-bold bg-slate-950/80 text-emerald-300 px-1.5 py-0.5 rounded border border-slate-700">
                  Step 04
                </span>
              </div>
              <div className="space-y-1">
                <h5 className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors">
                  FAS Titration & Emerald Green
                </h5>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-snug">
                  Dropwise FAS burette titration until irreversible shift to brilliant emerald green.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Navigation to Slide 2: Lab Testing Method */}
        {onNavigateTo3D && (
          <div className="pt-2 flex justify-end">
            <button
              onClick={onNavigateTo3D}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-3 shadow-lg shadow-emerald-200 transition-all hover:scale-[1.01]"
            >
              <span>{language === 'TA' ? 'ஸ்லைடு 02: ஆய்வக சோதனை முறை (WB Lab Testing)' : 'Open Slide 02: Walkley-Black Lab Testing Method'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

    </div>
  );
};
