import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Zap,
  Droplets,
  Cpu,
  Lock,
  Radio,
  Sun,
  ShieldAlert,
  ChevronRight,
  Activity,
  SlidersHorizontal,
  RefreshCw,
  Layers,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Video,
  Play,
} from 'lucide-react';
import { HardwareComponent } from '../types';
import { HardwareDetailModal } from './HardwareDetailModal';
import { LanguageCode, TRANSLATIONS } from '../i18n/translations';
import { useInstantMediaUrl } from '../utils/mediaPreloader';

interface HardwareGridProps {
  components: HardwareComponent[];
  onUpdateComponentValue: (id: string, delta: number) => void;
  onResetHardware: () => void;
  language: LanguageCode;
  onNavigateTo3D?: () => void;
}

export const HardwareGrid: React.FC<HardwareGridProps> = ({
  components,
  onUpdateComponentValue,
  onResetHardware,
  language,
  onNavigateTo3D,
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.EN;
  const instantVideoSrc = useInstantMediaUrl('/videos/subsoil_3d_tour.mp4');
  const instantPosterSrc = useInstantMediaUrl('/images/subsoil_3d_render.jpg');
  const [selectedComponent, setSelectedComponent] = useState<HardwareComponent | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [isSimulatingSpike, setIsSimulatingSpike] = useState(false);
  const [surfaceMv, setSurfaceMv] = useState(180.4);

  const handleSimulateSurfaceNoise = () => {
    setIsSimulatingSpike(true);
    setSurfaceMv(685.2);
    setTimeout(() => {
      setSurfaceMv(590.1);
    }, 1200);
    setTimeout(() => {
      setSurfaceMv(180.4);
      setIsSimulatingSpike(false);
    }, 3500);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap': return <Zap className="w-5 h-5 text-amber-600" />;
      case 'Droplets': return <Droplets className="w-5 h-5 text-cyan-600" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-emerald-600" />;
      case 'Lock': return <Lock className="w-5 h-5 text-indigo-600" />;
      case 'Radio': return <Radio className="w-5 h-5 text-teal-600" />;
      case 'Sun': return <Sun className="w-5 h-5 text-amber-500" />;
      case 'ShieldAlert': return <ShieldAlert className="w-5 h-5 text-emerald-600" />;
      case 'Video': return <Video className="w-5 h-5 text-purple-600" />;
      default: return <Activity className="w-5 h-5 text-emerald-600" />;
    }
  };

  const categories = [
    { id: 'all', label: 'All 8 Hardware Slots' },
    { id: 'sensor', label: 'Sensors (E_h & TDR)' },
    { id: 'compute', label: 'Edge AI (ESP32-S3)' },
    { id: 'crypto', label: 'Crypto (ATECC608A)' },
    { id: 'mesh', label: 'LoRa Mesh' },
    { id: 'power', label: 'Solar Power' },
    { id: 'casing', label: 'IP67 & 3D Station' },
  ];

  const filteredComponents = filterCategory === 'all'
    ? components
    : components.filter((c) => c.category === filterCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 bg-slate-50 min-h-screen">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-md">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono uppercase font-bold text-emerald-700 tracking-wider">
              Page 2 • Sub-Soil Hardware & Gadget Telemetry Grid
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            {t.hardwareTitle}
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            {t.hardwareSubtitle}
          </p>
        </div>

        {/* Global Hardware Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={onResetHardware}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-300 hover:bg-slate-200 text-xs font-bold text-slate-700 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{t.resetHardware}</span>
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilterCategory(cat.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
              filterCategory === cat.id
                ? 'bg-emerald-600 text-white font-bold shadow-sm'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Dual-Depth Differential Probe Highlight Card (Feature 2) */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950 border border-slate-700/80 rounded-3xl p-6 text-white shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase font-black bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 px-2 py-0.5 rounded-full">
                  DUAL-DEPTH DIFFERENTIAL ARRAY
                </span>
                <span className="text-xs text-slate-400 font-mono hidden sm:inline">
                  Surface Noise Filter vs 15-30cm Root-Zone True SOC
                </span>
              </div>
              <h3 className="text-lg font-black text-white mt-0.5">
                Sub-Surface Contact (15–30 cm) vs Surface Contact (0–5 cm)
              </h3>
            </div>
          </div>

          <button
            onClick={handleSimulateSurfaceNoise}
            disabled={isSimulatingSpike}
            className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-mono text-xs font-bold flex items-center gap-2 shadow-lg shadow-cyan-600/30 shrink-0 transition-all disabled:opacity-50"
          >
            <Droplets className="w-4 h-4" />
            <span>{isSimulatingSpike ? 'Simulating Surface Rain...' : 'Simulate Rain / Fertilizer Spike'}</span>
          </button>
        </div>

        {/* Dual Channel Split View */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Surface Contact */}
          <div className={`p-4 rounded-2xl border transition-all ${
            isSimulatingSpike ? 'bg-rose-950/40 border-rose-500' : 'bg-slate-950 border-slate-800'
          }`}>
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">Surface Contact (0–5 cm) • Optical Zone</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                isSimulatingSpike ? 'bg-rose-500 text-white animate-pulse' : 'bg-slate-800 text-slate-400'
              }`}>
                {isSimulatingSpike ? 'SURFACE DISTURBANCE' : 'WEATHER NOISE'}
              </span>
            </div>
            <div className="my-2 flex items-baseline gap-2">
              <span className="text-2xl font-black font-mono text-rose-400">
                +{surfaceMv.toFixed(1)} mV
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {isSimulatingSpike ? '(Fertilizer/Rain Surge)' : '(Diurnal Drift)'}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              What satellites and shallow probes see. Highly volatile and prone to accidental or fraudulent surface tampering.
            </p>
          </div>

          {/* Sub-Surface Root Zone */}
          <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/40">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-emerald-400 font-bold">Root-Zone Contact (15–30 cm) • Rhizosphere</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                TRUE SOIL CARBON
              </span>
            </div>
            <div className="my-2 flex items-baseline gap-2">
              <span className="text-2xl font-black font-mono text-emerald-400">
                +342.8 mV
              </span>
              <span className="text-xs text-emerald-300/80 font-mono">
                (Stable Extracellular Bio-Flux)
              </span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              True ground-truth biological microbial respiration. Completely buffered from weather and topsoil noise, guaranteeing Verra Tier-1 compliance.
            </p>
          </div>
        </div>
      </div>

      {/* Hardware Telemetry Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredComponents.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            onClick={() => setSelectedComponent(item)}
            className="group relative bg-white border border-slate-200 hover:border-emerald-500 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col justify-between overflow-hidden"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 group-hover:border-emerald-300 transition-colors">
                  {getIcon(item.icon)}
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-emerald-100 text-emerald-800 border border-emerald-300">
                    {item.status}
                  </span>
                </div>
              </div>

              {/* Name & Value */}
              <div className="mt-4">
                <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {item.name}
                </h3>

                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-black font-mono text-emerald-600">
                    {item.valueDisplay}
                  </span>
                  <span className="text-xs font-mono text-slate-500">{item.unit}</span>
                </div>

                <p className="mt-2 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>

                {/* Embedded Video Preview for 3D Video Tour Card (Last Slot) */}
                {item.id === 'subsoil-3d-station' && (
                  <div className="mt-3 relative rounded-xl overflow-hidden border border-slate-700 bg-black aspect-video group/vid shadow-inner">
                    <video
                      src={instantVideoSrc}
                      poster={instantPosterSrc}
                      preload="auto"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/75 backdrop-blur-sm border border-emerald-500/50 text-[10px] font-mono font-bold text-emerald-300 flex items-center gap-1.5 pointer-events-none">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                      <span>3D FLYTHROUGH VIDEO</span>
                    </div>

                    {onNavigateTo3D && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigateTo3D();
                        }}
                        className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-[10px] font-bold shadow-lg flex items-center gap-1 transition-all z-10"
                        title="Jump to Full Slide 2 Digital Twin & Video Experience"
                      >
                        <span>Open Slide 2 Twin</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Live Signal Quality & Tap Indicator */}
            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-slate-500">
              <span className="text-[11px]">
                Signal: <span className="text-emerald-700 font-bold">{item.rawTelemetry.signalQuality}%</span>
              </span>

              <span className="flex items-center gap-1 text-emerald-700 font-bold text-[11px] group-hover:translate-x-1 transition-transform">
                Specs <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Field Scenario Simulation Bar */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="text-xs font-bold font-mono text-amber-800 uppercase tracking-wider flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4" /> Interactive Field Environmental Simulation
          </h4>
          <p className="text-xs text-slate-600 mt-0.5">
            Trigger real agricultural scenario events to observe instantaneous hardware telemetry response across the sensing grid.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => {
              onUpdateComponentValue('redox-probe', +45);
              onUpdateComponentValue('tdr-moisture', +3.5);
            }}
            className="px-3 py-1.5 rounded-xl bg-emerald-100 border border-emerald-300 hover:bg-emerald-200 text-emerald-900 text-xs font-bold transition-colors"
          >
            🌱 Apply Bio-Organic Compost
          </button>
          <button
            onClick={() => {
              onUpdateComponentValue('tdr-moisture', +8.0);
              onUpdateComponentValue('redox-probe', -20);
            }}
            className="px-3 py-1.5 rounded-xl bg-cyan-100 border border-cyan-300 hover:bg-cyan-200 text-cyan-900 text-xs font-bold transition-colors"
          >
            🌧️ Monsoon Rainfall Pulse
          </button>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedComponent && (
        <HardwareDetailModal
          component={selectedComponent}
          onClose={() => setSelectedComponent(null)}
          onSimulateParam={onUpdateComponentValue}
          onNavigateTo3D={onNavigateTo3D}
        />
      )}
    </div>
  );
};
