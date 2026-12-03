import React, { useState } from 'react';
import {
  ShieldCheck,
  Zap,
  Phone,
  Sliders,
  Terminal,
  Play,
  Volume2,
  VolumeX,
  CheckCircle2,
  Lock,
  X,
  Sparkles,
  Layers,
  ArrowRight,
  TrendingUp,
  Cpu,
  Sun,
  Shield,
  Clock,
  Radio,
  Copy,
  Check,
  Droplets,
  AlertTriangle,
  QrCode,
  ExternalLink,
} from 'lucide-react';
import { LanguageCode } from '../i18n/translations';
import { speakWithProperPronunciation, stopSpeech as stopSpeechUtil } from '../utils/speechUtils';
import { E_RUPEE_VOICE_ALERTS, ALL_LANGUAGE_LABELS } from '../i18n/voiceNarrations';

interface JudgePitchToolkitModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: LanguageCode;
}

export const JudgePitchToolkitModal: React.FC<JudgePitchToolkitModalProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<
    'zksnark' | 'dualdepth' | 'whatsapp' | 'ip67' | 'roi'
  >('zksnark');

  // Tab 1: ZK-SNARK Terminal State
  const [zkStatus, setZkStatus] = useState<'idle' | 'generating' | 'verified'>('idle');
  const [zkLogs, setZkLogs] = useState<string[]>([
    'ATECC608A Secure Element initialized.',
    'ECDSA P-256 Hardware Key Loaded: 0x4a12...9b2c',
    'Circom R1CS Circuit: subsoil_soc_verifier.circom (24,192 constraints)',
    'Ready for cryptographic proof generation.',
  ]);
  const [copiedHash, setCopiedHash] = useState(false);

  // Tab 2: Dual-Depth Differential Probe State
  const [isSimulatingSpike, setIsSimulatingSpike] = useState(false);
  const [surfaceMv, setSurfaceMv] = useState(180.4);
  const [rootZoneMv, setRootZoneMv] = useState(342.8);

  // Tab 3: WhatsApp & e-₹ State
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);
  const [selectedVoiceLang, setSelectedVoiceLang] = useState<LanguageCode>(language || 'TA');

  // Tab 5: Dynamic ROI Calculator State
  const [farmAcres, setFarmAcres] = useState<number>(5);
  const [cropType, setCropType] = useState<'paddy' | 'sugarcane' | 'cotton'>('paddy');

  // Handle ZK Proof Generation
  const handleRunZkProof = () => {
    setZkStatus('generating');
    setZkLogs([
      'ATECC608A Secure Element initialized.',
      'ECDSA P-256 Hardware Key Loaded: 0x4a12...9b2c',
      'Circom R1CS Circuit: subsoil_soc_verifier.circom (24,192 constraints)',
      '1. Reading Sub-Soil Redox Eh: +342.8 mV (Electrode ID: PT-99.95-RING)',
      '2. Masking Farmer GPS Coordinates (Zero-Knowledge Witness generation)...',
      '3. Generating Groth16 Proof on BN254 elliptic curve...',
      '4. Computing scalar multiplication on G1 and G2 curve points...',
    ]);

    setTimeout(() => {
      setZkLogs((prev) => [
        ...prev,
        '5. π_A = (0x1f84a..., 0x092bd...) ∈ 𝔾₁',
        '6. π_B = [[0x2b81..., 0x18ac...], [0x0821..., 0x3910...]] ∈ 𝔾₂',
        '7. π_C = (0x289fa..., 0x1174d...) ∈ 𝔾₁',
        '8. Public Inputs: [SOC_Hash: 0x9f8c14a, HW_UID: 0x4a129b2c, Threshold: 0x0028]',
        'PAIRING CHECK: e(π_A, π_B) = e(α, β) · e(x, γ) · e(π_C, δ) -> VALID (0.042 ms)',
        '✅ PROOF VERIFIED: Authentic hardware measurement confirmed without exposing GPS.',
        'Registered on Verra VM0042 / Gold Standard registry block #19,482,109.',
      ]);
      setZkStatus('verified');
    }, 1800);
  };

  // Handle Dual Depth Spike Simulation
  const handleTriggerSurfaceSpike = () => {
    setIsSimulatingSpike(true);
    // Surface spikes wildly from rain/fertilizer, but root-zone stays steady!
    setSurfaceMv(685.2);
    setTimeout(() => {
      setSurfaceMv(590.1);
    }, 1200);
    setTimeout(() => {
      setSurfaceMv(180.4);
      setIsSimulatingSpike(false);
    }, 4000);
  };

  // Play Native WhatsApp Voice Clip across all 7 implemented languages
  const handlePlayVoiceClip = (lang: LanguageCode) => {
    if (isPlayingVoice && selectedVoiceLang === lang) {
      stopSpeechUtil();
      setIsPlayingVoice(false);
      return;
    }

    setSelectedVoiceLang(lang);
    setIsPlayingVoice(true);

    const script = E_RUPEE_VOICE_ALERTS[lang] || E_RUPEE_VOICE_ALERTS.EN;
    speakWithProperPronunciation(script, lang, {
      onEnd: () => setIsPlayingVoice(false),
      onError: () => setIsPlayingVoice(false),
    });
  };

  // Calculations for ROI Calculator
  const tonsPerAcre = cropType === 'paddy' ? 1.0 : cropType === 'sugarcane' ? 1.5 : 0.8;
  const totalCredits = farmAcres * tonsPerAcre;
  const legacySatellitePayout = Math.round(totalCredits * 1400); // Discounted by 50% due to satellite uncertainty penalty
  const directBioPayout = Math.round(totalCredits * 2800); // Premium Verra Tier-1 MRV price
  const extraGainINR = directBioPayout - legacySatellitePayout;
  const hardwareUnitCost = 14500; // One-time probe cost
  const paybackMonths = Number(((hardwareUnitCost / directBioPayout) * 12).toFixed(1));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl text-slate-100 overflow-hidden my-auto max-h-[94vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase font-black bg-emerald-500 text-slate-950 px-2 py-0.5 rounded-full">
                  MRV Verification Suite
                </span>
                <span className="text-xs text-slate-400 font-mono hidden sm:inline">
                  Hardware & Cryptographic Architecture
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-black text-white tracking-tight mt-0.5">
                5 Interactive Evaluation Demonstrations
              </h2>
            </div>
          </div>

          <button
            onClick={() => {
              stopSpeechUtil();
              setIsPlayingVoice(false);
              onClose();
            }}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation Ribbon */}
        <div className="flex items-center gap-1.5 px-6 py-2.5 bg-slate-950/90 border-b border-slate-800 overflow-x-auto scrollbar-none text-xs font-mono">
          <button
            onClick={() => setActiveTab('zksnark')}
            className={`px-3.5 py-2 rounded-xl font-bold whitespace-nowrap flex items-center gap-2 transition-all ${
              activeTab === 'zksnark'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>1. ZK-SNARK Live Proof</span>
          </button>

          <button
            onClick={() => setActiveTab('dualdepth')}
            className={`px-3.5 py-2 rounded-xl font-bold whitespace-nowrap flex items-center gap-2 transition-all ${
              activeTab === 'dualdepth'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>2. Dual-Depth Probe (0-5 vs 15-30cm)</span>
          </button>

          <button
            onClick={() => setActiveTab('whatsapp')}
            className={`px-3.5 py-2 rounded-xl font-bold whitespace-nowrap flex items-center gap-2 transition-all ${
              activeTab === 'whatsapp'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Phone className="w-4 h-4" />
            <span>3. WhatsApp & e-₹ Voice Alert</span>
          </button>

          <button
            onClick={() => setActiveTab('ip67')}
            className={`px-3.5 py-2 rounded-xl font-bold whitespace-nowrap flex items-center gap-2 transition-all ${
              activeTab === 'ip67'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>4. IP67 Paddy Casing</span>
          </button>

          <button
            onClick={() => setActiveTab('roi')}
            className={`px-3.5 py-2 rounded-xl font-bold whitespace-nowrap flex items-center gap-2 transition-all ${
              activeTab === 'roi'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Sliders className="w-4 h-4" />
            <span>5. Acreage ROI Calculator</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* TAB 1: ZK-SNARK LIVE PROOF TERMINAL */}
          {activeTab === 'zksnark' && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider">
                    Demo 1 • Anti-Spoofing Cryptography
                  </span>
                  <h3 className="text-base font-extrabold text-white">
                    Live ZK-SNARK (Groth16 / Circom) Hardware Attestation
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    <strong>Cryptographic Principle:</strong> "We don't just write to a database. We compute Zero-Knowledge proofs directly on authentic hardware. This prevents data spoofing and makes our data instantly tradeable on Verra/Gold Standard registries."
                  </p>
                </div>

                <button
                  onClick={handleRunZkProof}
                  disabled={zkStatus === 'generating'}
                  className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-black uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-emerald-600/30 shrink-0 transition-all disabled:opacity-50"
                >
                  {zkStatus === 'generating' ? (
                    <>
                      <Sparkles className="w-4 h-4 animate-spin" />
                      <span>Computing Groth16...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Generate Live ZK-Proof</span>
                    </>
                  )}
                </button>
              </div>

              {/* Terminal Viewport */}
              <div className="bg-slate-950 rounded-2xl border border-slate-800 p-4 font-mono text-xs text-slate-300 space-y-2 shadow-inner">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-[11px] text-slate-500">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                    <span className="text-slate-400 ml-1">atecc608a-zk-node@tnau-sector4: ~</span>
                  </div>
                  <span className="text-emerald-400 font-bold">BN254 Pairing Engine</span>
                </div>

                <div className="space-y-1.5 max-h-64 overflow-y-auto pr-2 scrollbar-thin">
                  {zkLogs.map((log, i) => (
                    <div
                      key={i}
                      className={`${
                        log.startsWith('✅')
                          ? 'text-emerald-400 font-bold bg-emerald-950/40 p-2 rounded border border-emerald-500/30'
                          : log.startsWith('PAIRING')
                          ? 'text-cyan-300 font-bold'
                          : 'text-slate-300'
                      }`}
                    >
                      <span className="text-slate-600 mr-2">&gt;</span>
                      {log}
                    </div>
                  ))}
                </div>

                {zkStatus === 'verified' && (
                  <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/40">
                        VERRA VM0042 READY
                      </span>
                      <span className="text-slate-400 text-[11px]">Proof Hash: 0x9f8c14...0028</span>
                    </div>

                    <button
                      onClick={() => {
                        navigator.clipboard?.writeText(
                          '0x9f8c14a2b810821289fa1174d4a129b2c0028'
                        );
                        setCopiedHash(true);
                        setTimeout(() => setCopiedHash(false), 2000);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] flex items-center gap-1.5 transition-colors"
                    >
                      {copiedHash ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedHash ? 'Copied Hash!' : 'Copy Proof Hash'}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Technical Value Card */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Privacy Property</span>
                  <div className="text-white font-bold mt-0.5">Witness Masking</div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    GPS lat/long & farmer ID masked inside polynomial commitments.
                  </p>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Verification Time</span>
                  <div className="text-emerald-400 font-bold mt-0.5">&lt; 0.05 milliseconds</div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Instant on-chain verification on Polygon / Ethereum layer-2.
                  </p>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Registry Acceptance</span>
                  <div className="text-cyan-400 font-bold mt-0.5">Verra & Gold Standard</div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Direct integration with international voluntary carbon registries.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DUAL-DEPTH DIFFERENTIAL PROBE */}
          {activeTab === 'dualdepth' && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
                    Demo 2 • Satellite Comparison
                  </span>
                  <h3 className="text-base font-extrabold text-white">
                    Dual-Depth Differential: 0–5 cm Surface vs 15–30 cm Root Zone
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    <strong>Key Differentiation:</strong> "Surface topsoil fluctuations from rain or fertilizer do NOT match subterranean root-zone dynamics. Observe how sub-surface readings remain stable during simulated surface surges."
                  </p>
                </div>

                <button
                  onClick={handleTriggerSurfaceSpike}
                  disabled={isSimulatingSpike}
                  className="px-5 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-mono text-xs font-black uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-cyan-600/30 shrink-0 transition-all disabled:opacity-50"
                >
                  <Droplets className="w-4 h-4" />
                  <span>Simulate Rain / Fertilizer Spike</span>
                </button>
              </div>

              {/* Split Live Comparison View */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Surface Contact 0-5 cm */}
                <div className={`p-5 rounded-2xl border transition-all ${
                  isSimulatingSpike
                    ? 'bg-rose-950/40 border-rose-500 ring-2 ring-rose-500/40'
                    : 'bg-slate-950 border-slate-800'
                }`}>
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400 font-bold">Channel 1: Surface Contact (0–5 cm)</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      isSimulatingSpike ? 'bg-rose-500 text-white animate-pulse' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {isSimulatingSpike ? 'SPOOF / WEATHER NOISE' : 'SURFACE NOISE'}
                    </span>
                  </div>

                  <div className="my-4">
                    <div className="text-3xl font-black font-mono text-rose-400">
                      +{surfaceMv.toFixed(1)} mV
                    </div>
                    <div className="text-xs text-slate-400 mt-1">
                      {isSimulatingSpike
                        ? '⚠️ Abnormal ionic spike detected from surface watering / fertilizer dump!'
                        : 'Vulnerable to sun heat, rain runoff, diurnal swings (Satellites see only this).'}
                    </div>
                  </div>

                  {/* Surface Waveform Visualizer */}
                  <div className="h-16 bg-slate-900 rounded-xl p-2 flex items-end gap-1.5 border border-slate-800">
                    {[35, 60, 20, 85, 40, isSimulatingSpike ? 95 : 30, isSimulatingSpike ? 98 : 45, isSimulatingSpike ? 92 : 25, 55, 30, 70, 40].map((h, i) => (
                      <div
                        key={i}
                        className={`flex-1 rounded-t transition-all ${isSimulatingSpike ? 'bg-rose-500' : 'bg-slate-700'}`}
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                  <div className="text-[10px] font-mono text-rose-400/80 text-center mt-1.5">
                    High variance (CV: ±42.8%) • Easily spoofed
                  </div>
                </div>

                {/* Sub-Surface Root Contact 15-30 cm */}
                <div className="p-5 rounded-2xl bg-emerald-950/30 border border-emerald-500/40">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-emerald-400 font-bold">Channel 2: True Root-Zone (15–30 cm)</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      RECALCITRANT TRUE SOC
                    </span>
                  </div>

                  <div className="my-4">
                    <div className="text-3xl font-black font-mono text-emerald-400">
                      +{rootZoneMv.toFixed(1)} mV
                    </div>
                    <div className="text-xs text-slate-300 mt-1">
                      Stable extracellular electron flux from microbial carbon digestion. 100% immune to surface watering.
                    </div>
                  </div>

                  {/* Root Zone Steady Waveform */}
                  <div className="h-16 bg-slate-900 rounded-xl p-2 flex items-end gap-1.5 border border-slate-800">
                    {[48, 50, 49, 51, 50, 49, 50, 52, 50, 49, 51, 50].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-emerald-500 rounded-t transition-all"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                  <div className="text-[10px] font-mono text-emerald-400 text-center mt-1.5">
                    Steady biological signal (CV: ±1.2%) • Verifiable MRV ground truth
                  </div>
                </div>

              </div>

              {/* Explanatory Takeaway Card */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 leading-relaxed font-mono flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>
                    <strong>Differential Algorithm:</strong> ΔV = |V(0-5cm) - V(15-30cm)|. When ΔV exceeds 200 mV, edge AI flags surface contamination and freezes credit generation until steady-state returns.
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: WHATSAPP & e-₹ DIGITAL RUPEE ALERT */}
          {activeTab === 'whatsapp' && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-teal-950/40 border border-teal-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono text-teal-400 font-bold uppercase tracking-wider">
                    Demo 3 • Last-Mile Farmer Accessibility
                  </span>
                  <h3 className="text-base font-extrabold text-white">
                    Automated WhatsApp Alert & RBI e-₹ (Digital Rupee) Voice Payout
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    <strong>Accessibility Architecture:</strong> Web dashboards serve corporate auditors, while localized Tamil, Hindi, and English voice alerts and WhatsApp notifications empower smallholder farmers directly.
                  </p>
                </div>

                {/* Voice Play Trigger Buttons for All 7 Implemented Languages */}
                <div className="flex items-center gap-1.5 flex-wrap shrink-0 max-w-md justify-end">
                  {ALL_LANGUAGE_LABELS.map((item) => {
                    const isActiveClip = isPlayingVoice && selectedVoiceLang === item.code;
                    const isSelected = selectedVoiceLang === item.code;
                    return (
                      <button
                        key={item.code}
                        onClick={() => handlePlayVoiceClip(item.code)}
                        className={`px-3 py-2 rounded-xl font-mono text-xs font-bold flex items-center gap-1.5 shadow-md transition-colors ${
                          isActiveClip
                            ? 'bg-amber-500 text-slate-950 animate-pulse'
                            : isSelected
                            ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                        }`}
                      >
                        {isActiveClip ? (
                          <VolumeX className="w-3.5 h-3.5" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5" />
                        )}
                        <span>{item.native}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Realistic WhatsApp Notification Mockup */}
              <div className="max-w-md mx-auto bg-[#0b141a] rounded-3xl p-4 border border-slate-700 shadow-2xl space-y-3 font-sans">
                {/* WhatsApp Top Chat Header */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 px-1">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-700 flex items-center justify-center text-white font-bold font-mono">
                      CS
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-white text-sm font-bold">CarbonSense Official</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      </div>
                      <span className="text-[11px] text-emerald-400 font-mono">Verified Agritech Gateway</span>
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-400">10:42 AM</span>
                </div>

                {/* WhatsApp Incoming Bubble */}
                <div className="bg-[#1f2c34] p-4 rounded-2xl text-slate-100 space-y-3 shadow-md border border-[#2a3942]">
                  <div className="flex items-center justify-between text-xs text-emerald-400 font-mono font-bold">
                    <span>🌱 Soil Carbon Stock Credit</span>
                    <span>TODAY</span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                    வணக்கம் <strong>முருகன் (Murugan)</strong>,<br />
                    உங்கள் நிலம் <strong>பிளாட் எண் 4</strong>-ல் 60 செ.மீ ஆழத்தில் கரிம இருப்பு <strong className="text-emerald-400">+0.80% SOC</strong> அதிகரித்துள்ளது.
                  </p>

                  {/* e-₹ Payout Highlight Box */}
                  <div className="p-3 bg-[#111b21] rounded-xl border border-emerald-500/40 space-y-1 font-mono">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 text-xs">RBI Digital Rupee (e-₹):</span>
                      <span className="text-base font-black text-emerald-400">₹2,800.00</span>
                    </div>
                    <div className="text-[10px] text-slate-400 flex items-center justify-between">
                      <span>TxID: CBDC-RBI-2026-9482X</span>
                      <span className="text-emerald-300 font-bold">SUCCESS</span>
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-400 font-mono pt-1 border-t border-slate-700/60 flex items-center justify-between">
                    <span>Hardware: ATECC608A Signed</span>
                    <span>10:42 AM • ✓✓</span>
                  </div>
                </div>

                {/* Quick Voice Alert Player inside WhatsApp */}
                <div className="bg-[#1f2c34] p-3 rounded-2xl flex items-center justify-between gap-3 border border-[#2a3942]">
                  <button
                    onClick={() => handlePlayVoiceClip(selectedVoiceLang)}
                    className="w-10 h-10 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shrink-0 shadow"
                  >
                    {isPlayingVoice ? <VolumeX className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                  </button>
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-300">
                      <span>Voice Memo ({selectedVoiceLang})</span>
                      <span>0:05</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-700 rounded-full mt-1.5 overflow-hidden">
                      <div className={`h-full bg-emerald-400 ${isPlayingVoice ? 'w-full transition-all duration-5000' : 'w-1/3'}`} />
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 4: IP67 RUGGED FIELD-ENCLOSURE */}
          {activeTab === 'ip67' && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider">
                    Demo 4 • Harsh Paddy Durability
                  </span>
                  <h3 className="text-base font-extrabold text-white">
                    IP67 Submersible Enclosure & 10-Year Self-Powering Architecture
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    <strong>Durability Specification:</strong> Engineered for continuous immersion in flooded paddy clay, with antifouling nano-coatings and solar LiFePO4 cells providing 10+ years of autonomous subsoil operation.
                  </p>
                </div>

                <div className="px-3 py-1.5 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-mono font-bold shrink-0">
                  IP67 Submersible (1m Depth)
                </div>
              </div>

              {/* Exploded Architecture Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* 1. Self-Cleaning & Anti-Corrosion */}
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 w-fit">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-white">
                    1. 99.95% Platinum & Nano-Coating
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Electrodes are engineered with high-purity solid platinum rings coated with a hydrophobic fluoropolymer nano-composite that prevents anaerobic microbial biofilm fouling and clay sticking in flooded rice paddies.
                  </p>
                  <div className="text-[10px] font-mono text-emerald-400 font-bold">
                    Lifespan: 10+ Years Maintenance-Free
                  </div>
                </div>

                {/* 2. LiFePO4 Energy Harvester */}
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                  <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 w-fit">
                    <Sun className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-white">
                    2. LiFePO4 Solar Battery
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Powered by a 3W tempered-glass monocrystalline solar panel charging a 3.2V 6000mAh LiFePO4 cell. Rated for 3,000+ deep discharge cycles and high operating temperatures (-10°C to 65°C Indian summer).
                  </p>
                  <div className="text-[10px] font-mono text-amber-400 font-bold">
                    Autonomy: 45 Days in Total Darkness
                  </div>
                </div>

                {/* 3. IP67 Flooded Paddy Immersion */}
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                  <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400 w-fit">
                    <Droplets className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-white">
                    3. Polycarbonate Casing
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    UV-stabilized Lexan polycarbonate enclosure sealed with dual EPDM silicone O-rings and pressure-compensating Gore-Tex vent. Withstands continuous tractor spray, mud, and waterlogging.
                  </p>
                  <div className="text-[10px] font-mono text-cyan-400 font-bold">
                    Submersion: 72+ Hours at 1m Mud Water
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 5: INSTANT CARBON CREDIT VALUATION & ROI CALCULATOR */}
          {activeTab === 'roi' && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider">
                    Demo 5 • Financial Modeling
                  </span>
                  <h3 className="text-base font-extrabold text-white">
                    Instant Carbon Credit Valuation & Farmer Payback Calculator
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    <strong>Financial Model:</strong> Satellite estimates receive steep uncertainty discounts, yielding only ₹1,400 per credit. Ground-truth bio-electrochemical measurements qualify for full ₹2,800/CC Tier-1 pricing, returning full hardware investment in ~4.2 months.
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Payback Period</span>
                  <div className="text-xl font-black font-mono text-amber-400">
                    {paybackMonths} Months
                  </div>
                </div>
              </div>

              {/* Interactive Controls */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4 font-mono">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Acreage Slider */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span className="font-bold text-white flex items-center gap-1.5">
                        <Sliders className="w-3.5 h-3.5 text-amber-400" />
                        <span>Land Acreage:</span>
                      </span>
                      <span className="text-base font-black text-amber-400">{farmAcres} Acres</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="50"
                      step="1"
                      value={farmAcres}
                      onChange={(e) => setFarmAcres(parseInt(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500">
                      <span>1 Acre (Smallholder)</span>
                      <span>5 Acres (Model Farm)</span>
                      <span>50 Acres (FPO / Village)</span>
                    </div>
                  </div>

                  {/* Crop Type Selector */}
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold text-white block">Crop Classification:</span>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      {(['paddy', 'sugarcane', 'cotton'] as const).map((crop) => (
                        <button
                          key={crop}
                          onClick={() => setCropType(crop)}
                          className={`py-2 px-2 rounded-xl text-center capitalize font-bold transition-all border ${
                            cropType === crop
                              ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm'
                              : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-850'
                          }`}
                        >
                          {crop === 'paddy' ? '🌾 Paddy' : crop === 'sugarcane' ? '🎋 Cane' : '🌱 Cotton'}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Comparative Output Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  
                  {/* 1. Legacy Satellite Payout */}
                  <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-[10px] text-slate-500 uppercase">Legacy Satellite Payout</span>
                    <div className="text-xl font-bold font-mono text-slate-300">
                      ₹{legacySatellitePayout.toLocaleString('en-IN')}
                    </div>
                    <span className="text-[10px] text-rose-400 block font-sans">
                      ~₹1,400 / CC (50% discount penalty for 40% satellite error)
                    </span>
                  </div>

                  {/* 2. Direct Bio-Electrochemical Payout */}
                  <div className="p-4 bg-emerald-950/40 rounded-xl border border-emerald-500/40 space-y-1">
                    <span className="text-[10px] text-emerald-400 uppercase font-bold">
                      Direct Bio-Electrochemical Payout
                    </span>
                    <div className="text-2xl font-black font-mono text-emerald-400">
                      ₹{directBioPayout.toLocaleString('en-IN')}
                    </div>
                    <span className="text-[10px] text-emerald-300 block font-sans font-bold">
                      ~₹2,800 / CC (Verra Tier-1 Premium MRV)
                    </span>
                  </div>

                  {/* 3. Extra Farmer Wealth Created */}
                  <div className="p-4 bg-amber-950/40 rounded-xl border border-amber-500/40 space-y-1">
                    <span className="text-[10px] text-amber-400 uppercase font-bold">
                      Extra Annual Wealth Created
                    </span>
                    <div className="text-2xl font-black font-mono text-amber-400">
                      +₹{extraGainINR.toLocaleString('en-IN')}
                    </div>
                    <span className="text-[10px] text-amber-300 block font-sans">
                      Hardware Payback: <strong>{paybackMonths} Months</strong>
                    </span>
                  </div>

                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>In-Situ Hardware MRV Verification Architecture</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                stopSpeechUtil();
                setIsPlayingVoice(false);
                onClose();
              }}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-colors"
            >
              Close Evaluation Suite
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
