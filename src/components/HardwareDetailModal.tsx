import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Cpu, Zap, Droplets, Lock, Radio, Sun, ShieldAlert, Terminal, Video, Play, Pause, Volume2, VolumeX, ExternalLink } from 'lucide-react';
import { HardwareComponent } from '../types';
import { useInstantMediaUrl } from '../utils/mediaPreloader';

interface HardwareDetailModalProps {
  component: HardwareComponent | null;
  onClose: () => void;
  onSimulateParam: (id: string, delta: number) => void;
  onNavigateTo3D?: () => void;
}

export const HardwareDetailModal: React.FC<HardwareDetailModalProps> = ({
  component,
  onClose,
  onSimulateParam,
  onNavigateTo3D,
}) => {
  const [isPlayingVideo, setIsPlayingVideo] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const instantVideoSrc = useInstantMediaUrl('/videos/subsoil_3d_tour.mp4');
  const instantPosterSrc = useInstantMediaUrl('/images/subsoil_3d_render.jpg');

  if (!component) return null;

  const toggleVideo = () => {
    if (!modalVideoRef.current) return;
    if (modalVideoRef.current.paused) {
      modalVideoRef.current.play();
      setIsPlayingVideo(true);
    } else {
      modalVideoRef.current.pause();
      setIsPlayingVideo(false);
    }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap': return <Zap className="w-6 h-6 text-amber-600" />;
      case 'Droplets': return <Droplets className="w-6 h-6 text-cyan-600" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-emerald-600" />;
      case 'Lock': return <Lock className="w-6 h-6 text-indigo-600" />;
      case 'Radio': return <Radio className="w-6 h-6 text-teal-600" />;
      case 'Sun': return <Sun className="w-6 h-6 text-amber-500" />;
      case 'ShieldAlert': return <ShieldAlert className="w-6 h-6 text-emerald-600" />;
      case 'Video': return <Video className="w-6 h-6 text-purple-600" />;
      default: return <Cpu className="w-6 h-6 text-emerald-600" />;
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-2xl p-6 shadow-2xl text-slate-900 max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-start justify-between pb-4 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-slate-100 border border-slate-200">
                {getIcon(component.icon)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-slate-900">{component.name}</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-emerald-100 text-emerald-800 border border-emerald-300">
                    {component.status}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5">{component.description}</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Current Reading Hero Banner */}
          <div className="my-5 p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-500 font-mono uppercase">Current Telemetry Signal</span>
              <div className="text-3xl font-black font-mono text-emerald-600 mt-1">
                {component.valueDisplay} <span className="text-sm font-normal text-slate-500">{component.unit}</span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-500 font-mono">Signal Integrity</span>
              <div className="flex items-center gap-1.5 mt-1">
                <div className="w-20 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 rounded-full"
                    style={{ width: `${component.rawTelemetry.signalQuality}%` }}
                  />
                </div>
                <span className="text-xs font-mono font-bold text-emerald-700">
                  {component.rawTelemetry.signalQuality}%
                </span>
              </div>
            </div>
          </div>

          {/* 3D Video Tour Embedded Walkthrough for Casing / 3D Station */}
          {(component.id === 'subsoil-3d-station' || component.id === 'ip67-casing') && (
            <div className="my-5 rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 shadow-xl">
              <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-emerald-400 font-bold uppercase tracking-wider">
                    Sub-Soil In-Situ 3D Video Walkthrough (1080p MP4)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={toggleVideo}
                    className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                    title={isPlayingVideo ? 'Pause Video' : 'Play Video'}
                  >
                    {isPlayingVideo ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={() => {
                      if (modalVideoRef.current) {
                        modalVideoRef.current.muted = !isMuted;
                        setIsMuted(!isMuted);
                      }
                    }}
                    className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                    title={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="relative aspect-video w-full bg-black flex items-center justify-center">
                <video
                  ref={modalVideoRef}
                  src={instantVideoSrc}
                  poster={instantPosterSrc}
                  preload="auto"
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  onPlay={() => setIsPlayingVideo(true)}
                  onPause={() => setIsPlayingVideo(false)}
                  className="w-full h-full object-cover"
                />

                {onNavigateTo3D && (
                  <button
                    onClick={() => {
                      onClose();
                      onNavigateTo3D();
                    }}
                    className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-emerald-600/90 hover:bg-emerald-600 text-white text-xs font-bold font-mono flex items-center gap-1.5 shadow-lg backdrop-blur-sm transition-all"
                  >
                    <span>Full 3D WebGL Twin (Slide 2)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Technical Specifications Breakdown */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold font-mono text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
              <Terminal className="w-4 h-4" /> Technical Architecture & Hardware Specifications
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {Object.entries(component.technicalSpecs).map(([key, val]) => (
                <div key={key} className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-slate-500 block font-mono text-[11px]">{key}</span>
                  <span className="font-semibold text-slate-900 text-xs mt-0.5 block">{val}</span>
                </div>
              ))}
            </div>

            {/* Circuit Pinout & Protocol */}
            {component.circuitPinout && (
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs">
                <span className="text-slate-500 block mb-1 text-[11px]">Hardware Pinout & Bus Interconnect:</span>
                <code className="text-emerald-800 bg-emerald-50 px-2 py-1 rounded block border border-emerald-200 font-bold">
                  {component.circuitPinout}
                </code>
              </div>
            )}

            {/* Raw Telemetry Live Feed Stream */}
            <div className="p-3.5 rounded-xl bg-slate-900 text-white font-mono text-xs space-y-1">
              <div className="flex items-center justify-between text-slate-400 text-[11px] mb-1">
                <span>Encrypted Serial Data Buffer</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> STREAMING
                </span>
              </div>
              <p className="text-cyan-300">{component.rawTelemetry.param1}</p>
              <p className="text-teal-300">{component.rawTelemetry.param2}</p>
              <p className="text-slate-500 text-[10px]">Synced {component.rawTelemetry.lastSyncedSec}s ago • ATECC608A ECDSA Signed</p>
            </div>
          </div>

          {/* Interactive Simulation Controls */}
          <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-mono">Field Trigger Simulation:</span>
            <div className="flex gap-2">
              <button
                onClick={() => onSimulateParam(component.id, -5)}
                className="px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-300 hover:bg-slate-200 text-xs text-slate-700 font-bold transition-colors"
              >
                - Decrease Signal
              </button>
              <button
                onClick={() => onSimulateParam(component.id, +5)}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-colors"
              >
                + Surge Signal
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
