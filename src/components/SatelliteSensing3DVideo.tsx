import React, { useEffect, useRef, useState, useMemo } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  Layers,
  Zap,
  Radio,
  Sun,
  Moon,
  Eye,
  Sliders,
  Maximize2,
  Volume2,
  VolumeX,
  Sparkles,
  ShieldCheck,
  Cpu,
  Compass,
  ArrowRight,
  ArrowLeft,
  Info,
  RefreshCw,
  Activity,
  CheckCircle2,
  Droplets,
  Film,
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Subtitles,
  Satellite,
  Globe2,
  Scan,
  Radar,
  Split,
  Camera,
  ExternalLink,
  Flame,
} from 'lucide-react';
import { LanguageCode, TRANSLATIONS } from '../i18n/translations';
import { speakWithProperPronunciation, stopSpeech as stopSpeechUtil } from '../utils/speechUtils';
import { SATELLITE_SENSING_NARRATION } from '../i18n/voiceNarrations';
import { useInstantMediaUrl } from '../utils/mediaPreloader';

interface SatelliteSensing3DVideoProps {
  language: LanguageCode;
  onNavigateToSlide?: (page: number) => void;
  liveVoltageMV?: number;
  liveMoisturePercent?: number;
  currentSocTonnage?: number;
}

export interface SatelliteHotspot {
  id: string;
  name: string;
  category: string;
  altitudeOrBand: string;
  liveMetric: string;
  description: string;
  scientificPrinciple: string;
  technicalSpecs: string;
  color: string;
}

export const SatelliteSensing3DVideo: React.FC<SatelliteSensing3DVideoProps> = ({
  language,
  onNavigateToSlide,
  liveVoltageMV = 342.8,
  liveMoisturePercent = 28.4,
  currentSocTonnage = 42.5,
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.EN;
  const instantSubsoilRenderUrl = useInstantMediaUrl('/images/subsoil_3d_render.jpg');

  // View Mode: 3D Video Tour, Interactive 3D WebGL, or Reference Schematics
  const [activeMainView, setActiveMainView] = useState<'video' | 'webgl' | 'schematic'>('video');

  // Reference Picture Mode: Satellite Architecture, Sub-Soil Picture, or Side-by-Side Dual View
  const [referenceDisplayMode, setReferenceDisplayMode] = useState<'satellite' | 'subsoil' | 'dual'>('dual');
  const [isReferenceModalOpen, setIsReferenceModalOpen] = useState<boolean>(false);

  // Video Player & Simulation State
  const canvasTourRef = useRef<HTMLCanvasElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(true);
  const [videoProgress, setVideoProgress] = useState<number>(0);
  const [videoCurrentTime, setVideoCurrentTime] = useState<number>(0);
  const videoDuration = 20; // 20-second simulated satellite orbital flyover
  const [isVideoMuted, setIsVideoMuted] = useState<boolean>(true);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [showVideoCC, setShowVideoCC] = useState<boolean>(true);
  const [showVideoHUD, setShowVideoHUD] = useState<boolean>(true);
  const [isLooping, setIsLooping] = useState<boolean>(true);
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);
  const [activeSpectralBand, setActiveSpectralBand] = useState<'RGB' | 'NDVI' | 'SOC' | 'SAR' | 'FUSION'>('NDVI');
  const [isReadingAudio, setIsReadingAudio] = useState<boolean>(false);

  // Time Formatter
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Satellite Video Chapters
  const videoChapters = useMemo(() => [
    {
      id: 'sat-ch1',
      time: 0,
      endTime: 5,
      title: t.satChapter1Title || 'Orbital Pass & Sun-Synchronous LEO (705 km)',
      badge: '0:00 - 0:05',
      icon: '🛰️',
      hotspotId: 'satellite-bus',
      subtitleEN: 'Sentinel-2 & Landsat-9 Sun-Synchronous Polar Orbit at 705 km altitude, establishing a 290 km swath with 5-day global revisit.',
      subtitleTA: '705 கி.மீ உயரத்தில் சூரிய-ஒத்திசைவு துருவ சுற்றுப்பாதையில் இயங்கும் விண்கலம்: 290 கி.மீ பரப்பை 5 நாட்களுக்கு ஒருமுறை ஸ்கேன் செய்கிறது.',
    },
    {
      id: 'sat-ch2',
      time: 5,
      endTime: 10,
      title: t.satChapter2Title || 'Multispectral VNIR & SWIR Optical Scan',
      badge: '0:05 - 0:10',
      icon: '🌈',
      hotspotId: 'vnir-swir-payload',
      subtitleEN: 'Multispectral Instrument (MSI) captures 13 bands: B4 (Red) & B8 (NIR) calculate live NDVI biomass, while B11 & B12 (SWIR) map topsoil organic carbon absorption.',
      subtitleTA: 'மல்டிஸ்பெக்ட்ரல் கருவி 13 அலைவரிசைகளில் ஒளியைப் பதிவு செய்கிறது: B4 மற்றும் B8 தாவர பயோமாஸையும், B11 & B12 மேல்மண் கரிம கார்பனையும் கண்டறிகிறது.',
    },
    {
      id: 'sat-ch3',
      time: 10,
      endTime: 15,
      title: t.satChapter3Title || 'Synthetic Aperture Radar (SAR) Microwave Sensing',
      badge: '0:10 - 0:15',
      icon: '📡',
      hotspotId: 'sar-radar',
      subtitleEN: 'Sentinel-1 C-Band (5.4 GHz) Synthetic Aperture Radar penetrates cloud cover and crop canopies, measuring 0-5 cm soil moisture and surface roughness.',
      subtitleTA: 'சிந்தெடிக் அப்பர்ச்சர் ரேடார் (SAR) மேகங்களை ஊடுருவி, நிலத்தின் மேற்பரப்பு ஈரப்பதம் மற்றும் மண் கடினத்தன்மையை மைக்ரோவேவ் மூலம் துல்லியமாக அளவிடுகிறது.',
    },
    {
      id: 'sat-ch4',
      time: 15,
      endTime: 20,
      title: t.satChapter4Title || 'Ground-Truth Fusion with 60cm Sub-Soil Probe',
      badge: '0:15 - 0:20',
      icon: '💎',
      hotspotId: 'ground-truth-fusion',
      subtitleEN: 'Tier 3 MRV Hybrid Calibration: Spaceborne topsoil reflectance is continuously calibrated against deep 0-60 cm subterranean bio-redox probes for verified 100-year carbon permanence.',
      subtitleTA: 'விண்வெளி-நிலத்தடி கலப்பின சரிபார்ப்பு: விண்வெளித் தகவல்கள் நமது 0-60 செ.மீ ஆழமான பயோ-ரெடாக்ஸ் சென்சாருடன் இணைக்கப்பட்டு நூறு ஆண்டு நிலையான கார்பன் சான்றை வழங்குகிறது.',
    },
  ], [t]);

  // Handle Video Chapter Jumps
  const handleSeekChapter = (startTime: number, hotspotId: string) => {
    setVideoCurrentTime(startTime);
    setVideoProgress((startTime / videoDuration) * 100);
    setSelectedHotspotId(hotspotId);
    if (!isVideoPlaying) setIsVideoPlaying(true);
  };

  // Video Scrub
  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseFloat(e.target.value);
    const newTime = (newProgress / 100) * videoDuration;
    setVideoProgress(newProgress);
    setVideoCurrentTime(newTime);
  };

  // Jump by delta seconds
  const jumpTime = (delta: number) => {
    const target = Math.min(Math.max(videoCurrentTime + delta, 0), videoDuration);
    setVideoCurrentTime(target);
    setVideoProgress((target / videoDuration) * 100);
  };

  // Speed Rate Cycle
  const cyclePlaybackRate = () => {
    const rates = [0.75, 1, 1.25, 1.5, 2];
    const nextIdx = (rates.indexOf(playbackRate) + 1) % rates.length;
    setPlaybackRate(rates[nextIdx]);
  };

  // Fullscreen toggle
  const toggleFullscreen = () => {
    const container = videoContainerRef.current;
    if (!container) return;
    if (!document.fullscreenElement) {
      container.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  // ---------------------------------------------------------------------------
  // ANIMATED 3D CINEMATIC SATELLITE FLYOVER VIDEO SIMULATION (Canvas 60fps)
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (activeMainView !== 'video') return;
    const canvas = canvasTourRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let lastTimestamp = performance.now();

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth * window.devicePixelRatio;
        canvas.height = (parent.clientHeight || 560) * window.devicePixelRatio;
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      }
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const renderFrame = (timestamp: number) => {
      animId = requestAnimationFrame(renderFrame);

      const delta = (timestamp - lastTimestamp) / 1000;
      lastTimestamp = timestamp;

      // Update simulated video time if playing
      if (isVideoPlaying) {
        setVideoCurrentTime((prev) => {
          let next = prev + delta * playbackRate;
          if (next >= videoDuration) {
            if (isLooping) {
              next = 0;
            } else {
              next = videoDuration;
              setIsVideoPlaying(false);
            }
          }
          setVideoProgress((next / videoDuration) * 100);
          const chIdx = videoChapters.findIndex((c) => next >= c.time && next < c.endTime);
          if (chIdx !== -1 && chIdx !== activeChapterIndex) {
            setActiveChapterIndex(chIdx);
          }
          return next;
        });
      }

      const w = canvas.width / window.devicePixelRatio;
      const h = canvas.height / window.devicePixelRatio;
      const tSec = videoCurrentTime;

      // Clear Screen: Deep Space Gradient
      const spaceGrad = ctx.createLinearGradient(0, 0, 0, h);
      spaceGrad.addColorStop(0, '#030712'); // Deep Space Noir
      spaceGrad.addColorStop(0.4, '#090d1a');
      spaceGrad.addColorStop(0.7, '#0b192e');
      spaceGrad.addColorStop(1, '#06202a'); // Atmosphere horizon
      ctx.fillStyle = spaceGrad;
      ctx.fillRect(0, 0, w, h);

      // Starfield with Twinkle
      ctx.save();
      const numStars = 80;
      for (let i = 0; i < numStars; i++) {
        const sx = ((i * 137.5) % w);
        const sy = ((i * 83.3) % (h * 0.55));
        const twinkle = 0.3 + 0.7 * Math.sin(tSec * 3 + i);
        ctx.fillStyle = `rgba(255, 255, 255, ${twinkle * 0.8})`;
        ctx.beginPath();
        ctx.arc(sx, sy, (i % 3 === 0 ? 1.5 : 1), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Earth Limb Curvature (Atmospheric Glow)
      const earthRadius = w * 1.4;
      const earthCenterX = w * 0.5;
      const earthCenterY = h * 1.8;

      ctx.save();
      // Outer Atmospheric Cyan Halo
      const atmoGrad = ctx.createRadialGradient(
        earthCenterX, earthCenterY, earthRadius * 0.85,
        earthCenterX, earthCenterY, earthRadius * 1.05
      );
      atmoGrad.addColorStop(0, 'rgba(14, 165, 233, 0.45)');
      atmoGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.25)');
      atmoGrad.addColorStop(1, 'rgba(2, 132, 199, 0)');
      ctx.fillStyle = atmoGrad;
      ctx.beginPath();
      ctx.arc(earthCenterX, earthCenterY, earthRadius * 1.05, 0, Math.PI * 2);
      ctx.fill();

      // Earth Surface Curve
      ctx.beginPath();
      ctx.arc(earthCenterX, earthCenterY, earthRadius, 0, Math.PI * 2);
      ctx.fillStyle = '#0f1f1a';
      ctx.fill();
      ctx.clip(); // Clip everything on ground below this curve

      // Agricultural Farmland Surface Grid Simulation
      const groundScroll = (tSec * 45) % 120;
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.2)';
      ctx.lineWidth = 1;

      // Draw perspective farm parcel grid
      const gridCols = 16;
      const gridRows = 12;
      for (let r = 0; r < gridRows; r++) {
        const py = h * 0.52 + (r * r * 3) + (groundScroll * (r + 1) * 0.1);
        if (py > h + 50) continue;
        ctx.beginPath();
        ctx.moveTo(0, py);
        ctx.lineTo(w, py);
        ctx.stroke();
      }
      for (let c = 0; c <= gridCols; c++) {
        const px = (w / gridCols) * c;
        ctx.beginPath();
        ctx.moveTo(w * 0.5 + (px - w * 0.5) * 0.2, h * 0.52);
        ctx.lineTo(px, h);
        ctx.stroke();
      }

      // Draw Multi-Spectral Heatmap Parcels (NDVI / SOC proxy / SAR moisture)
      const parcels = [
        { col: 3, row: 4, ndvi: 0.84, soc: 2.8, sar: 32 },
        { col: 4, row: 4, ndvi: 0.78, soc: 2.5, sar: 29 },
        { col: 7, row: 5, ndvi: 0.91, soc: 3.2, sar: 35 },
        { col: 8, row: 5, ndvi: 0.65, soc: 2.1, sar: 24 },
        { col: 9, row: 6, ndvi: 0.88, soc: 3.0, sar: 30 },
        { col: 11, row: 4, ndvi: 0.72, soc: 2.4, sar: 28 },
        { col: 12, row: 5, ndvi: 0.82, soc: 2.7, sar: 31 },
      ];

      parcels.forEach((p) => {
        const x1 = (w / gridCols) * p.col;
        const x2 = (w / gridCols) * (p.col + 1.2);
        const y1 = h * 0.58 + p.row * 24;
        const y2 = y1 + 22;

        let parcelColor = 'rgba(16, 185, 129, 0.4)';
        if (activeSpectralBand === 'RGB') {
          parcelColor = 'rgba(34, 197, 94, 0.35)';
        } else if (activeSpectralBand === 'NDVI') {
          // Lush Green to Emerald
          parcelColor = `rgba(16, 185, 129, ${0.35 + p.ndvi * 0.4})`;
        } else if (activeSpectralBand === 'SOC') {
          // Amber / Gold soil organic carbon
          parcelColor = `rgba(245, 158, 11, ${0.4 + (p.soc / 4) * 0.4})`;
        } else if (activeSpectralBand === 'SAR') {
          // Cyan / Blue dielectric moisture
          parcelColor = `rgba(6, 182, 212, ${0.35 + (p.sar / 40) * 0.45})`;
        } else if (activeSpectralBand === 'FUSION') {
          // Violet / Teal hybrid verified
          parcelColor = 'rgba(139, 92, 246, 0.5)';
        }

        ctx.fillStyle = parcelColor;
        ctx.fillRect(x1, y1, x2 - x1, y2 - y1);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);
      });

      // Ground Target Anchor: In-situ Sub-Soil Probe location
      const probeGroundX = w * 0.52;
      const probeGroundY = h * 0.76;

      // Pulsing Target Radar Circles on ground
      const pulseRing = (tSec * 2) % 1;
      ctx.strokeStyle = `rgba(52, 211, 153, ${1 - pulseRing})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(probeGroundX, probeGroundY, 15 + pulseRing * 45, 0, Math.PI * 2);
      ctx.stroke();

      // Probe Pin Icon
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(probeGroundX, probeGroundY, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Ground Pin Text Label
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('📍 SUB-SOIL IN-SITU PROBE (60cm)', probeGroundX, probeGroundY + 18);
      ctx.fillStyle = '#34d399';
      ctx.fillText(`Eh: +${liveVoltageMV} mV | SOC: ${currentSocTonnage} T/Ha`, probeGroundX, probeGroundY + 30);

      ctx.restore(); // Restore Earth clip

      // Dynamic Volumetric Scanning Cone / Swath Beams from Satellite
      const satX = w * 0.42 + Math.sin(tSec * 0.4) * 35;
      const satY = h * 0.22;

      ctx.save();
      // Translucent Optical & LiDAR Scanning Frustum
      const swathGrad = ctx.createLinearGradient(satX, satY, satX, h * 0.75);
      if (activeSpectralBand === 'SAR') {
        swathGrad.addColorStop(0, 'rgba(6, 182, 212, 0.6)');
        swathGrad.addColorStop(0.6, 'rgba(6, 182, 212, 0.25)');
        swathGrad.addColorStop(1, 'rgba(6, 182, 212, 0.02)');
      } else if (activeSpectralBand === 'SOC') {
        swathGrad.addColorStop(0, 'rgba(245, 158, 11, 0.6)');
        swathGrad.addColorStop(0.6, 'rgba(245, 158, 11, 0.25)');
        swathGrad.addColorStop(1, 'rgba(245, 158, 11, 0.02)');
      } else {
        swathGrad.addColorStop(0, 'rgba(16, 185, 129, 0.7)');
        swathGrad.addColorStop(0.5, 'rgba(52, 211, 153, 0.2)');
        swathGrad.addColorStop(1, 'rgba(16, 185, 129, 0.01)');
      }
      ctx.fillStyle = swathGrad;
      ctx.beginPath();
      ctx.moveTo(satX, satY + 15);
      ctx.lineTo(w * 0.2, h * 0.78);
      ctx.lineTo(w * 0.85, h * 0.78);
      ctx.closePath();
      ctx.fill();

      // Laser Scanner Center Line
      ctx.strokeStyle = activeSpectralBand === 'SAR' ? 'rgba(34, 211, 238, 0.8)' : 'rgba(110, 231, 183, 0.9)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(satX, satY + 15);
      ctx.lineTo(probeGroundX, probeGroundY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Animated Microwave Radar Pulse Rings (SAR)
      const radarCount = 4;
      for (let r = 0; r < radarCount; r++) {
        const prog = ((tSec * 1.5 + r * 0.25) % 1);
        const ry = satY + (probeGroundY - satY) * prog;
        const rx = satX + (probeGroundX - satX) * prog;
        const rSize = 10 + prog * 65;

        ctx.strokeStyle = `rgba(56, 189, 248, ${0.7 * (1 - prog)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(rx, ry, rSize * 1.4, rSize * 0.5, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Uplink / Telemetry Data Packets from Sub-Soil Node to Satellite
      for (let p = 0; p < 5; p++) {
        const pProg = ((tSec * 2 + p * 0.2) % 1);
        const px = probeGroundX + (satX - probeGroundX) * pProg;
        const py = probeGroundY + (satY - probeGroundY) * pProg;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      // Render 3D High-Tech Satellite Model (Spacecraft Bus & Solar Arrays)
      ctx.save();
      ctx.translate(satX, satY);

      // Satellite Main Chassis (Gold Foil Thermal Shielding)
      const bodyW = 44;
      const bodyH = 34;

      // Glow behind satellite
      const satGlow = ctx.createRadialGradient(0, 0, 10, 0, 0, 60);
      satGlow.addColorStop(0, 'rgba(251, 191, 36, 0.4)');
      satGlow.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = satGlow;
      ctx.beginPath();
      ctx.arc(0, 0, 60, 0, Math.PI * 2);
      ctx.fill();

      // Solar Panel Left Wing
      const wingW = 75;
      const wingH = 24;
      ctx.fillStyle = '#0f2b48';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
      ctx.fillRect(-bodyW / 2 - wingW - 10, -wingH / 2, wingW, wingH);
      ctx.strokeRect(-bodyW / 2 - wingW - 10, -wingH / 2, wingW, wingH);

      // Solar Panel Left Wing Grid lines
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
      ctx.lineWidth = 1;
      for (let g = 1; g < 4; g++) {
        const gx = -bodyW / 2 - wingW - 10 + (wingW / 4) * g;
        ctx.beginPath();
        ctx.moveTo(gx, -wingH / 2);
        ctx.lineTo(gx, wingH / 2);
        ctx.stroke();
      }

      // Solar Panel Right Wing
      ctx.fillStyle = '#0f2b48';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
      ctx.fillRect(bodyW / 2 + 10, -wingH / 2, wingW, wingH);
      ctx.strokeRect(bodyW / 2 + 10, -wingH / 2, wingW, wingH);

      // Solar Panel Right Wing Grid lines
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
      for (let g = 1; g < 4; g++) {
        const gx = bodyW / 2 + 10 + (wingW / 4) * g;
        ctx.beginPath();
        ctx.moveTo(gx, -wingH / 2);
        ctx.lineTo(gx, wingH / 2);
        ctx.stroke();
      }

      // Panel Strut Connectors
      ctx.fillStyle = '#64748b';
      ctx.fillRect(-bodyW / 2 - 10, -3, 10, 6);
      ctx.fillRect(bodyW / 2, -3, 10, 6);

      // Satellite Bus (Gold Foil Multi-Layer Insulation)
      const busGrad = ctx.createLinearGradient(-bodyW / 2, -bodyH / 2, bodyW / 2, bodyH / 2);
      busGrad.addColorStop(0, '#fef08a');
      busGrad.addColorStop(0.3, '#eab308');
      busGrad.addColorStop(0.7, '#ca8a04');
      busGrad.addColorStop(1, '#854d0e');
      ctx.fillStyle = busGrad;
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-bodyW / 2, -bodyH / 2, bodyW, bodyH, 4);
      ctx.fill();
      ctx.stroke();

      // Optical Camera Aperture Lens (Facing Nadir Down)
      ctx.fillStyle = '#090d16';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, bodyH / 2 + 4, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Camera Lens Reflection
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(-2, bodyH / 2 + 2, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Parabolic SAR Radar Dish Antenna
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(12, -bodyH / 2 - 8, 12, Math.PI * 0.8, Math.PI * 1.8);
      ctx.stroke();
      // Antenna Feed Horn
      ctx.beginPath();
      ctx.moveTo(12, -bodyH / 2);
      ctx.lineTo(12, -bodyH / 2 - 16);
      ctx.stroke();

      // Satellite Status Heartbeat LED
      const blink = Math.floor(tSec * 3) % 2 === 0;
      ctx.fillStyle = blink ? '#22c55e' : '#15803d';
      ctx.beginPath();
      ctx.arc(-12, -8, 2.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    animId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [activeMainView, isVideoPlaying, videoCurrentTime, playbackRate, isLooping, activeChapterIndex, activeSpectralBand, liveVoltageMV, currentSocTonnage]);

  // ---------------------------------------------------------------------------
  // INTERACTIVE 3D WEBGL THREE.JS SIMULATION SCENE
  // ---------------------------------------------------------------------------
  const webglMountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const satGroupRef = useRef<THREE.Group | null>(null);
  const earthPlateRef = useRef<THREE.Mesh | null>(null);
  const scanConeRef = useRef<THREE.Mesh | null>(null);
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(true);
  const [isNightMode, setIsNightMode] = useState<boolean>(false);
  const [isWireframe, setIsWireframe] = useState<boolean>(false);
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>('vnir-swir-payload');

  // Satellite Catalog Data
  const satelliteHotspots: SatelliteHotspot[] = useMemo(() => [
    {
      id: 'vnir-swir-payload',
      name: language === 'TA' ? 'VNIR & SWIR மல்டிஸ்பெக்ட்ரல் ஆப்டிகல் கருவி' : 'Multispectral Instrument (MSI) VNIR + SWIR',
      category: 'Spaceborne Optical Sensing',
      altitudeOrBand: 'Bands B2, B3, B4, B8, B11, B12 (10m - 20m)',
      liveMetric: 'NDVI: 0.78 • SWIR Absorption: 1.42',
      description: language === 'TA'
        ? 'சூரிய ஒளியின் சிவப்பு (Red) மற்றும் அகச்சிவப்பு (NIR) அலைநீளங்களைப் பயன்படுத்தி பயிர் வளர்ச்சியையும், SWIR அலைநீளங்கள் மூலம் மேல்மண் கரிமப் பொருளையும் அளவிடுகிறது.'
        : '13-Band optical sensor array measuring surface reflectance. High-resolution VNIR bands compute chlorophyll photosynthetic vitality (NDVI), while short-wave infrared (SWIR-1/2) detects hydroxyl and organic carbon absorption signatures in bare soil.',
      scientificPrinciple: 'NDVI = (NIR - Red) / (NIR + Red) • Bare Soil Carbon Index BSI = [(B11 + B4) - (B8 + B2)] / [(B11 + B4) + (B8 + B2)]',
      technicalSpecs: 'Pushbroom imager • 10m GSD (Visible/NIR) • 20m GSD (SWIR) • 290 km swath width • Signal-to-Noise Ratio > 170',
      color: '#10b981',
    },
    {
      id: 'sar-radar',
      name: language === 'TA' ? 'Sentinel-1 C-Band சிந்தெடிக் அப்பர்ச்சர் ரேடார் (SAR)' : 'Synthetic Aperture Radar (SAR C-Band 5.4 GHz)',
      category: 'Active Microwave Radar',
      altitudeOrBand: 'C-Band 5.405 GHz (VV + VH Polarization)',
      liveMetric: 'Surface VWC: 27.8% • σ°: -12.4 dB',
      description: language === 'TA'
        ? 'மேக மூட்டம் அல்லது இரவிலும் நிலத்தின் மேற்பரப்பில் மைக்ரோவேவ் சிக்னல்களைச் செலுத்தி மேல் 5 செ.மீ மண் ஈரப்பதம் மற்றும் நில அமைப்பைக் கணக்கிடுகிறது.'
        : 'Active microwave radar pulsing coherent C-band waves through dense monsoonal clouds. Measures backscatter coefficient (sigma nought) directly correlated with top 0-5 cm soil moisture dielectric permittivity and tillage roughness.',
      scientificPrinciple: 'Dielectric mixing models correlate complex permittivity (epsilon) with volumetric water content independent of cloud cover.',
      technicalSpecs: '12m phased array antenna • Interferometric Wide (IW) swath 250 km • Spatial resolution 5m x 20m • Dual polarization (VV, VH)',
      color: '#06b6d4',
    },
    {
      id: 'satellite-bus',
      name: language === 'TA' ? 'விண்கல மையம் & சூரிய மின் பலகங்கள்' : 'Sun-Synchronous LEO Spacecraft Bus & Power',
      category: 'Orbital Platform & Telecom',
      altitudeOrBand: '705 km Orbit • 98.2° Inclination',
      liveMetric: 'Velocity: 7.56 km/s • 5-Day Revisit',
      description: language === 'TA'
        ? '705 கி.மீ உயரத்தில் இயங்கும் விண்கலம், தினமும் அதே சூரிய கோணத்தில் பண்ணைகளைக் கடந்து துல்லியமான ஒப்பீட்டுத் தரவை வழங்குகிறது.'
        : '3-Axis stabilized spacecraft platform flying in Sun-Synchronous Dawn-Dusk orbit with a 10:30 AM equator crossing time, ensuring uniform solar zenith angles for consistent longitudinal carbon tracking across agricultural seasons.',
      scientificPrinciple: 'J2 perturbation precession matched to Earth’s annual revolution ensures identical sun illumination angles year-round.',
      technicalSpecs: 'Mass: 1,140 kg • Dual Monocrystalline GaAs Solar Array (2.2 kW) • S/X-Band downlink 560 Mbps • Hydrazine monopropellant thrusters',
      color: '#f59e0b',
    },
    {
      id: 'atmospheric-correction',
      name: language === 'TA' ? 'Sen2Cor வளிமண்டல திருத்தம் & மேக வடிகட்டி' : 'Sen2Cor Atmospheric Correction & Cloud Masking',
      category: 'Processing & Radiometric QA',
      altitudeOrBand: 'Bottom-Of-Atmosphere (BOA) Level-2A',
      liveMetric: 'Aerosol Optical Depth (AOD): 0.12',
      description: language === 'TA'
        ? 'வளிமண்டலத்தில் உள்ள தூசி, நீராவி மற்றும் மேக நிழல்களை நீக்கி, மண்ணின் உண்மையான ஒளிர்திரளை மட்டும் கணக்கிடுகிறது.'
        : 'Automated radiative transfer modeling (MODTRAN-based Sen2Cor) eliminating Rayleigh atmospheric scattering, ozone absorption, and cirrus clouds to yield true surface Bottom-Of-Atmosphere (BOA) reflectance.',
      scientificPrinciple: 'Level-1C Top-Of-Atmosphere (TOA) is corrected to Level-2A BOA: ρ_BOA = (π * L_TOA) / (ESUN * cos(θ_s) * τ_down * τ_up) - path_radiance.',
      technicalSpecs: 'Cloud screening accuracy: 98.4% • Water vapor retrieval at 940 nm • Sub-pixel snow/shadow classification',
      color: '#8b5cf6',
    },
    {
      id: 'ground-truth-fusion',
      name: language === 'TA' ? 'நிலத்தடி 60 செ.மீ சென்சார் உடன் கலப்பின இணைப்பு' : 'In-Situ 60cm Sub-Soil Ground-Truth Calibration Anchor',
      category: 'Tier 3 MRV Ground-Truth Coupling',
      altitudeOrBand: 'Subterranean: 0 - 60 cm Soil Depth',
      liveMetric: `Eh: +${liveVoltageMV} mV • SOC: ${currentSocTonnage} T/Ha`,
      description: language === 'TA'
        ? 'செயற்கைக்கோள் மேற்பரப்பை மட்டுமே பார்க்க முடியும். நமது 60 செ.மீ நிலத்தடி பயோ-ரெடாக்ஸ் சென்சார் ஆழமான கார்பனை அளந்து விண்கலத் தரவை நூறு மடங்கு துல்லியமாக்குகிறது.'
        : 'Satellites only see the top 1-5 mm of bare soil and cannot penetrate deep root zones. Our subterranean platinum redox probe (0-60 cm) provides the indispensable ground-truth anchor, training onboard AI to calibrate orbital indices into verified 100-year deep carbon stocks.',
      scientificPrinciple: 'Hybrid MRV Tier 3: SOC_total = f(Satellite_NDVI, Satellite_SWIR, InSitu_Eh, InSitu_VWC, Lab_WalkleyBlack).',
      technicalSpecs: 'Continuous 24/7 subterranean redox • ±0.1 mV resolution • ATECC608A cryptographic signing • Direct UPI settlement integration',
      color: '#10b981',
    },
  ], [language, liveVoltageMV, currentSocTonnage]);

  // Selected Hotspot Object
  const currentSelectedHotspot = useMemo(() => {
    return satelliteHotspots.find((h) => h.id === selectedHotspotId) || satelliteHotspots[0];
  }, [satelliteHotspots, selectedHotspotId]);

  // Audio Speech Narration across all 7 implemented languages
  const handleToggleAudioNarration = () => {
    if (isReadingAudio) {
      stopSpeechUtil();
      setIsReadingAudio(false);
      return;
    }

    setIsReadingAudio(true);

    const speechScript = SATELLITE_SENSING_NARRATION[language] || SATELLITE_SENSING_NARRATION.EN;

    speakWithProperPronunciation(speechScript, language, {
      onEnd: () => setIsReadingAudio(false),
      onError: () => setIsReadingAudio(false),
    });
  };

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      stopSpeechUtil();
    };
  }, []);

  // WebGL Scene Initialization
  useEffect(() => {
    if (activeMainView !== 'webgl' || !webglMountRef.current) return;

    const width = webglMountRef.current.clientWidth;
    const height = webglMountRef.current.clientHeight || 560;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(isNightMode ? 0x050811 : 0x090f1d);

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(2.8, 2.2, 3.2);
    cameraRef.current = camera;

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    rendererRef.current = renderer;

    webglMountRef.current.innerHTML = '';
    webglMountRef.current.appendChild(renderer.domElement);

    // 4. OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 1.2;
    controls.maxDistance = 8.0;
    controls.target.set(0, 0, 0);
    controlsRef.current = controls;

    // 5. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, isNightMode ? 0.4 : 0.85);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfff8eb, 2.0);
    sunLight.position.set(4, 5, 3);
    sunLight.castShadow = true;
    scene.add(sunLight);

    // Cyan scanning laser light
    const scanLight = new THREE.PointLight(0x10b981, 2, 4);
    scanLight.position.set(0, 0.8, 0);
    scene.add(scanLight);

    // 6. Build 3D Satellite Model
    const satGroup = new THREE.Group();
    satGroup.position.set(0, 1.2, 0);
    satGroupRef.current = satGroup;
    scene.add(satGroup);

    // Main Spacecraft Body (Gold Foil Box)
    const busMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      metalness: 0.9,
      roughness: 0.2,
      wireframe: isWireframe,
    });
    const busGeom = new THREE.BoxGeometry(0.36, 0.32, 0.36);
    const busMesh = new THREE.Mesh(busGeom, busMat);
    busMesh.castShadow = true;
    satGroup.add(busMesh);

    // Solar Arrays (Dual Wings)
    const solarMat = new THREE.MeshStandardMaterial({
      color: 0x1e3a8a,
      metalness: 0.7,
      roughness: 0.2,
      emissive: 0x0284c7,
      emissiveIntensity: 0.2,
      wireframe: isWireframe,
    });
    const wingGeom = new THREE.BoxGeometry(0.9, 0.02, 0.28);

    const leftWing = new THREE.Mesh(wingGeom, solarMat);
    leftWing.position.set(-0.68, 0, 0);
    satGroup.add(leftWing);

    const rightWing = new THREE.Mesh(wingGeom, solarMat);
    rightWing.position.set(0.68, 0, 0);
    satGroup.add(rightWing);

    // Optical Camera Lens (Pointing Downward)
    const lensMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      metalness: 0.95,
      roughness: 0.05,
      emissive: 0x10b981,
      emissiveIntensity: 0.5,
    });
    const lensGeom = new THREE.CylinderGeometry(0.07, 0.09, 0.12, 24);
    const lensMesh = new THREE.Mesh(lensGeom, lensMat);
    lensMesh.position.set(0, -0.2, 0);
    satGroup.add(lensMesh);

    // SAR Radar Dish (Parabolic)
    const dishMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.8,
      roughness: 0.3,
      side: THREE.DoubleSide,
    });
    const dishGeom = new THREE.SphereGeometry(0.14, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.4);
    const dishMesh = new THREE.Mesh(dishGeom, dishMat);
    dishMesh.rotation.x = Math.PI * 1.1;
    dishMesh.position.set(0.12, 0.22, 0);
    satGroup.add(dishMesh);

    // Volumetric Scanning Cone (Frustum hitting the ground)
    const coneGeom = new THREE.ConeGeometry(0.95, 1.4, 32, 1, true);
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      wireframe: false,
    });
    const scanCone = new THREE.Mesh(coneGeom, coneMat);
    scanCone.position.set(0, 0.5, 0);
    scanCone.rotation.x = Math.PI;
    scene.add(scanCone);
    scanConeRef.current = scanCone;

    // 7. Ground Earth / Agricultural Farmland Plate
    const plateGeom = new THREE.CylinderGeometry(1.6, 1.6, 0.1, 48);
    const plateMat = new THREE.MeshStandardMaterial({
      color: activeSpectralBand === 'NDVI' ? 0x065f46 : activeSpectralBand === 'SOC' ? 0x78350f : 0x0f172a,
      roughness: 0.8,
      metalness: 0.1,
    });
    const earthPlate = new THREE.Mesh(plateGeom, plateMat);
    earthPlate.position.set(0, -0.25, 0);
    earthPlate.receiveShadow = true;
    scene.add(earthPlate);
    earthPlateRef.current = earthPlate;

    // Ground Farm Grid Ring
    const gridHelper = new THREE.GridHelper(2.6, 16, 0x10b981, 0x1e293b);
    gridHelper.position.set(0, -0.19, 0);
    scene.add(gridHelper);

    // In-situ ground sensor beacon on the ground
    const beaconMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
    const beaconGeom = new THREE.SphereGeometry(0.04, 16, 16);
    const beaconMesh = new THREE.Mesh(beaconGeom, beaconMat);
    beaconMesh.position.set(0.2, -0.18, 0.2);
    scene.add(beaconMesh);

    // Starfield Points in Background
    const starCount = 300;
    const starGeom = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 18;
      starPositions[i + 1] = (Math.random() - 0.5) * 18;
      starPositions[i + 2] = (Math.random() - 0.5) * 18;
    }
    starGeom.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.04, transparent: true, opacity: 0.8 });
    const starField = new THREE.Points(starGeom, starMat);
    scene.add(starField);

    // 8. Animation Loop
    let clock = new THREE.Clock();
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      controls.update();

      // Satellite gentle orbital drift
      if (isAutoRotating) {
        scene.rotation.y = elapsed * 0.12;
      }

      // Scanning cone pulse
      if (scanConeRef.current) {
        (scanConeRef.current.material as THREE.MeshBasicMaterial).opacity = 0.18 + Math.sin(elapsed * 4) * 0.08;
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!webglMountRef.current || !renderer || !camera) return;
      const w = webglMountRef.current.clientWidth;
      const h = webglMountRef.current.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
      renderer.dispose();
    };
  }, [activeMainView, isNightMode, isWireframe, isAutoRotating, activeSpectralBand]);

  // Camera Presets for WebGL
  const setCameraPreset = (preset: 'orbital' | 'sat-close' | 'ground' | 'fusion') => {
    if (!cameraRef.current || !controlsRef.current) return;
    if (preset === 'orbital') {
      cameraRef.current.position.set(2.8, 2.2, 3.2);
      controlsRef.current.target.set(0, 0, 0);
    } else if (preset === 'sat-close') {
      cameraRef.current.position.set(0.6, 1.4, 0.9);
      controlsRef.current.target.set(0, 1.2, 0);
    } else if (preset === 'ground') {
      cameraRef.current.position.set(0, 0.2, 2.2);
      controlsRef.current.target.set(0, -0.2, 0);
    } else if (preset === 'fusion') {
      cameraRef.current.position.set(1.5, 0.8, 1.8);
      controlsRef.current.target.set(0.2, 0.4, 0.2);
    }
    controlsRef.current.update();
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-8 animate-fadeIn">
      
      {/* Top Banner Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-cyan-600/20 via-emerald-600/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5">
                <Satellite className="w-3.5 h-3.5 animate-pulse" />
                <span>SLIDE 03 • SATELLITE REMOTE SENSING METHOD</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Sentinel-2B / Landsat-9 LEO (705 km)
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Coupled with In-Situ Sub-Soil 3D Twin
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {t.satVideoTitle || 'Satellite Remote Sensing 3D Video & Orbital MRV'}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {t.satVideoSubtitle || 'Spaceborne multispectral optical & SAR microwave radar monitoring coupled with ground-truth sub-soil digital twin.'}
            </p>
          </div>

          {/* Quick Audio Narration & Slide Navigation Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
            <button
              onClick={handleToggleAudioNarration}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-md ${
                isReadingAudio
                  ? 'bg-rose-600 text-white animate-pulse'
                  : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white'
              }`}
            >
              {isReadingAudio ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{isReadingAudio ? 'Stop Voice Narration' : 'Narrate Remote Sensing'}</span>
            </button>

            {onNavigateToSlide && (
              <button
                onClick={() => onNavigateToSlide(4)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 hover:text-emerald-300 font-mono font-bold text-xs uppercase tracking-wider transition-colors flex items-center gap-2 border border-slate-700"
                title="Jump to Next Slide: 04 3D Sub-Soil Digital Twin"
              >
                <span>Next: 04 3D Twin</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* View Switcher Ribbon: Video, 3D WebGL, Reference Schematics */}
        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 bg-slate-950/80 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setActiveMainView('video')}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 ${
                activeMainView === 'video'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Film className="w-4 h-4" />
              <span>3D Video Tour (Orbital Pass)</span>
            </button>

            <button
              onClick={() => setActiveMainView('webgl')}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 ${
                activeMainView === 'webgl'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Globe2 className="w-4 h-4" />
              <span>Interactive 3D WebGL Simulation</span>
            </button>

            <button
              onClick={() => setActiveMainView('schematic')}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 ${
                activeMainView === 'schematic'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Scan className="w-4 h-4" />
              <span>Reference Picture & Schematics</span>
            </button>
          </div>

          {/* Quick Spectral Band Selector */}
          <div className="flex items-center gap-1.5 bg-slate-950/80 px-3 py-1.5 rounded-2xl border border-slate-800 text-xs font-mono">
            <span className="text-slate-400 mr-1 flex items-center gap-1">
              <Radar className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Spectral Band:</span>
            </span>
            {(['RGB', 'NDVI', 'SOC', 'SAR', 'FUSION'] as const).map((band) => (
              <button
                key={band}
                onClick={() => setActiveSpectralBand(band)}
                className={`px-2 py-1 rounded-lg font-bold transition-all ${
                  activeSpectralBand === band
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {band}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main View Area */}
      <div className="space-y-6">
        
        {/* ================================================================= */}
        {/* MODE 1: 3D CINEMATIC VIDEO TOUR (SATELLITE ORBITAL FLYOVER) */}
        {/* ================================================================= */}
        {activeMainView === 'video' && (
          <div
            ref={videoContainerRef}
            className="bg-slate-950 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col relative group select-none"
          >
            {/* Top Video Header HUD Bar */}
            <div className="bg-slate-900/90 backdrop-blur-md px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 z-20">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  ● REC [3D SPACEBORNE SATELLITE FLYTHROUGH]
                </span>
                <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded-md border border-cyan-800/60 hidden sm:inline">
                  Sentinel-2 MSI + Sentinel-1 SAR
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono text-slate-300">
                <span className="text-emerald-400 font-bold">ALT: 705.4 km</span>
                <span className="text-slate-600">•</span>
                <span className="text-cyan-400 font-bold">VEL: 7.56 km/s</span>
                <span className="text-slate-600">•</span>
                <span className="text-amber-400 font-bold">SWATH: 290 km</span>
              </div>
            </div>

            {/* Video Canvas Viewport */}
            <div className="w-full h-[480px] sm:h-[580px] relative bg-slate-950 flex items-center justify-center overflow-hidden">
              <canvas
                ref={canvasTourRef}
                className="w-full h-full object-cover block cursor-pointer"
                onClick={() => setIsVideoPlaying(!isVideoPlaying)}
              />

              {/* HUD Telemetry Overlay */}
              {showVideoHUD && (
                <div className="absolute inset-0 pointer-events-none p-4 sm:p-6 flex flex-col justify-between z-10 font-mono text-[11px] text-slate-300">
                  {/* Top HUD Row */}
                  <div className="flex items-center justify-between">
                    <div className="bg-slate-900/85 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 flex items-center gap-2">
                      <span className="text-emerald-400 font-bold">TARGET:</span>
                      <span>11.0168° N, 76.9558° E</span>
                      <span className="text-slate-500">•</span>
                      <span className="text-slate-300">TNAU Agricultural MRV Zone</span>
                    </div>

                    <div className="bg-slate-900/85 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 flex items-center gap-2">
                      <span className="text-cyan-400 font-bold">BAND MODE:</span>
                      <span className="text-white font-bold">{activeSpectralBand}</span>
                      <span className="text-slate-500">|</span>
                      <span className="text-emerald-400">10m GSD</span>
                    </div>
                  </div>

                  {/* Center Flight Crosshair / Targeting Reticle */}
                  <div className="flex items-center justify-center">
                    <div className="w-56 h-36 border border-cyan-500/25 rounded-2xl relative flex items-center justify-center">
                      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan-400" />
                      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan-400" />
                      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-cyan-400" />
                      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyan-400" />
                      
                      <div className="text-[10px] text-cyan-400/90 font-mono tracking-widest uppercase text-center space-y-1">
                        <div>ORBITAL SWATH SCAN</div>
                        <div className="text-[9px] text-emerald-400">GROUND TRUTH LOCKED</div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom HUD Metrics Row */}
                  <div className="flex items-center justify-between">
                    <div className="bg-slate-900/85 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 flex items-center gap-3">
                      <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                        <span>NDVI:</span>
                        <span>0.78</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                        <span>SOC Proxy:</span>
                        <span>2.41%</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-cyan-400 font-bold">
                        <span>SAR Moisture:</span>
                        <span>27.8%</span>
                      </div>
                      <div className="hidden sm:flex items-center gap-1.5 text-violet-400 font-bold">
                        <span>In-Situ Eh:</span>
                        <span>+{liveVoltageMV} mV</span>
                      </div>
                    </div>

                    <div className="bg-slate-900/85 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 hidden sm:flex items-center gap-2 text-slate-400">
                      <Radio className="w-3.5 h-3.5 text-emerald-400" />
                      <span>X-Band Telemetry: 560 Mbps Downlink</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Subtitles / Closed Captions */}
              {showVideoCC && (
                <div className="absolute bottom-4 left-4 right-4 z-20 pointer-events-none flex justify-center">
                  <div className="bg-slate-950/90 backdrop-blur-md border border-slate-700/80 text-white px-5 py-2.5 rounded-2xl max-w-3xl text-center shadow-2xl space-y-1 animate-fadeIn">
                    <div className="text-xs sm:text-sm font-semibold text-emerald-300">
                      {language === 'TA'
                        ? videoChapters[activeChapterIndex]?.subtitleTA
                        : videoChapters[activeChapterIndex]?.subtitleEN}
                    </div>
                    {language !== 'EN' && (
                      <div className="text-[10px] text-slate-400 font-mono">
                        {videoChapters[activeChapterIndex]?.subtitleEN}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Video Scrubber & Progress Bar */}
            <div className="bg-slate-900 px-4 pt-3 pb-1 border-t border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">{formatTime(videoCurrentTime)}</span>
                  <span>/</span>
                  <span>{formatTime(videoDuration)}</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-slate-400">
                  <span>Current Chapter:</span>
                  <span className="text-cyan-300 font-bold">
                    {videoChapters[activeChapterIndex]?.title}
                  </span>
                </div>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                step="0.1"
                value={videoProgress}
                onChange={handleScrub}
                className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
            </div>

            {/* Video Playback Ribbon */}
            <div className="bg-slate-950 px-4 py-3 border-t border-slate-900 flex flex-wrap items-center justify-between gap-3">
              {/* Left Playback Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                  className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-colors shadow-sm"
                  title={isVideoPlaying ? 'Pause Video' : 'Play Video'}
                >
                  {isVideoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>

                <button
                  onClick={() => jumpTime(-5)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                  title="Rewind 5 Seconds"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => jumpTime(5)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                  title="Forward 5 Seconds"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={cyclePlaybackRate}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono font-bold transition-colors"
                  title="Playback Speed"
                >
                  {playbackRate}x
                </button>

                <button
                  onClick={() => setShowVideoCC(!showVideoCC)}
                  className={`p-2 rounded-xl border text-xs font-mono transition-colors ${
                    showVideoCC
                      ? 'bg-emerald-950 border-emerald-700 text-emerald-300'
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                  title="Toggle Subtitles / Closed Captions"
                >
                  <Subtitles className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Right Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsLooping(!isLooping)}
                  className={`px-2.5 py-1.5 rounded-xl border text-xs font-mono font-bold transition-colors ${
                    isLooping
                      ? 'bg-emerald-950 border-emerald-700 text-emerald-300'
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                  title="Toggle Loop"
                >
                  Loop {isLooping ? 'ON' : 'OFF'}
                </button>

                <button
                  onClick={toggleFullscreen}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                  title="Fullscreen"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Video Chapter Quick Jump Cards */}
            <div className="bg-slate-900/60 p-3 sm:p-4 border-t border-slate-800/80">
              <div className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-wider mb-2 flex items-center justify-between">
                <span>Satellite Flight Chapters:</span>
                <span className="text-cyan-400">Click to Fly to Sensing Stage</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {videoChapters.map((ch, idx) => {
                  const isActive = activeChapterIndex === idx;
                  return (
                    <button
                      key={ch.id}
                      onClick={() => handleSeekChapter(ch.time, ch.hotspotId)}
                      className={`p-2.5 rounded-xl text-left font-mono transition-all border flex flex-col justify-between ${
                        isActive
                          ? 'bg-cyan-950/70 border-cyan-500 text-white shadow-sm ring-1 ring-cyan-500/30'
                          : 'bg-slate-900/50 hover:bg-slate-800/80 border-slate-800 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px]">
                        <span>{ch.icon} Ch 0{idx + 1}</span>
                        <span className={isActive ? 'text-cyan-400 font-bold' : 'text-slate-500'}>
                          {ch.badge}
                        </span>
                      </div>
                      <div className="text-xs font-bold truncate mt-1">
                        {ch.title}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* ================================================================= */}
        {/* MODE 2: INTERACTIVE 3D WEBGL ORBITAL SIMULATION */}
        {/* ================================================================= */}
        {activeMainView === 'webgl' && (
          <div className="bg-slate-950 rounded-3xl border border-slate-800 shadow-xl overflow-hidden relative group">
            {/* Top 3D Control Ribbon */}
            <div className="bg-slate-900/90 backdrop-blur-md px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 z-10">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11px] font-mono text-slate-400 mr-1 flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Camera:</span>
                </span>
                <button
                  onClick={() => setCameraPreset('orbital')}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors"
                >
                  Orbital Wide
                </button>
                <button
                  onClick={() => setCameraPreset('sat-close')}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-800 text-amber-400 hover:bg-slate-700 transition-colors"
                >
                  Satellite Close-up
                </button>
                <button
                  onClick={() => setCameraPreset('ground')}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-800 text-emerald-400 hover:bg-slate-700 transition-colors"
                >
                  Nadir Farmland
                </button>
                <button
                  onClick={() => setCameraPreset('fusion')}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-800 text-cyan-400 hover:bg-slate-700 transition-colors"
                >
                  Sensor Fusion
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsNightMode(!isNightMode)}
                  className={`p-1.5 rounded-lg border text-xs transition-colors ${
                    isNightMode ? 'bg-indigo-950 border-indigo-700 text-indigo-300' : 'bg-slate-800 border-slate-700 text-slate-300'
                  }`}
                  title={isNightMode ? 'Switch to Day Light' : 'Switch to Orbital Night Terminator'}
                >
                  {isNightMode ? <Moon className="w-4 h-4 text-cyan-300" /> : <Sun className="w-4 h-4 text-amber-400" />}
                </button>

                <button
                  onClick={() => setIsAutoRotating(!isAutoRotating)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-colors ${
                    isAutoRotating ? 'bg-emerald-950 border-emerald-700 text-emerald-300' : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                >
                  Orbit {isAutoRotating ? 'ON' : 'OFF'}
                </button>

                <button
                  onClick={() => setIsWireframe(!isWireframe)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-colors ${
                    isWireframe ? 'bg-cyan-950 border-cyan-700 text-cyan-300' : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                >
                  Wireframe
                </button>
              </div>
            </div>

            {/* Three.js Container */}
            <div ref={webglMountRef} className="w-full h-[520px] sm:h-[600px] relative bg-slate-950" />

            {/* Bottom 3D WebGL Info Footer */}
            <div className="bg-slate-900 px-4 py-3 border-t border-slate-800 flex flex-wrap items-center justify-between text-xs font-mono text-slate-300 gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-white font-bold">Interactive WebGL:</span>
                <span className="text-slate-400">Click & Drag to rotate orbit • Scroll to zoom</span>
              </div>
              <span className="text-cyan-400">Spaceborne LEO 705 km • Dual Solar Arrays • SAR Radar Swath</span>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* MODE 3: REFERENCE SCHEMATICS & DUAL PICTURE VIEWER ("KEEP FOR REFERENCE") */}
        {/* ================================================================= */}
        {activeMainView === 'schematic' && (
          <div className="bg-slate-950 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col relative group">
            
            {/* Top Reference Ribbon */}
            <div className="bg-slate-900/90 backdrop-blur-md px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 z-10">
              <div className="flex items-center gap-2">
                <Scan className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  Technical Architecture & Reference Pictures
                </span>
                <span className="text-[10px] font-mono text-amber-300 bg-amber-950/70 border border-amber-800/80 px-2 py-0.5 rounded-full">
                  Keep for Reference
                </span>
              </div>

              {/* Toggle Display: Satellite Schematic, Sub-Soil Picture, or Dual View */}
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono">
                <button
                  onClick={() => setReferenceDisplayMode('dual')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
                    referenceDisplayMode === 'dual'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Split className="w-3.5 h-3.5" />
                  <span>Dual Side-by-Side</span>
                </button>

                <button
                  onClick={() => setReferenceDisplayMode('satellite')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
                    referenceDisplayMode === 'satellite'
                      ? 'bg-cyan-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Satellite className="w-3.5 h-3.5" />
                  <span>Satellite Remote Sensing</span>
                </button>

                <button
                  onClick={() => setReferenceDisplayMode('subsoil')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
                    referenceDisplayMode === 'subsoil'
                      ? 'bg-amber-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Sub-Soil Reference Picture</span>
                </button>
              </div>
            </div>

            {/* Reference Image / Schematic Presentation Area */}
            <div className="p-4 sm:p-6 bg-slate-950">
              
              {/* VIEW: DUAL SIDE-BY-SIDE */}
              {referenceDisplayMode === 'dual' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                  
                  {/* Left Card: Satellite Remote Sensing Architecture */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                      <div className="flex items-center gap-2">
                        <Satellite className="w-4 h-4 text-cyan-400" />
                        <span className="text-xs font-mono font-bold text-white uppercase">
                          Figure 1: Spaceborne Remote Sensing
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-cyan-300 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                        Macro Coverage: 10,000+ Ha (10m Res)
                      </span>
                    </div>

                    {/* High-Resolution Scientific Remote Sensing Vector Diagram */}
                    <div className="w-full h-72 sm:h-80 bg-slate-950 rounded-xl border border-slate-800 p-4 flex flex-col justify-between relative overflow-hidden font-mono text-xs">
                      {/* Diagram Sky / Orbit */}
                      <div className="flex items-center justify-between">
                        <div className="p-2.5 rounded-xl bg-slate-900/90 border border-cyan-500/40 text-cyan-300">
                          <div className="font-bold flex items-center gap-1.5">
                            <Satellite className="w-4 h-4 text-cyan-400" />
                            <span>Sentinel-2B / Landsat-9</span>
                          </div>
                          <div className="text-[10px] text-slate-400">Altitude: 705 km • 98.2° Polar</div>
                        </div>

                        <div className="text-right p-2 rounded-xl bg-slate-900/90 border border-slate-800">
                          <div className="text-emerald-400 font-bold">Spectral Channels:</div>
                          <div className="text-[10px] text-slate-300">B4 Red, B8 NIR, B11 SWIR</div>
                        </div>
                      </div>

                      {/* Animated Laser Beams & Radar Sweep Cone */}
                      <div className="relative my-auto flex items-center justify-center">
                        <div className="w-full h-32 flex items-center justify-center relative">
                          <div className="w-64 h-24 border-b-2 border-dashed border-cyan-400/60 rounded-full flex items-center justify-center" />
                          <div className="absolute text-center text-[10px] text-slate-400 bg-slate-900/90 px-3 py-1 rounded-lg border border-slate-700">
                            Swath Scan Cone (290 km Swath Width)
                          </div>
                        </div>
                      </div>

                      {/* Ground Stratum Layer in Diagram */}
                      <div className="p-2.5 rounded-xl bg-slate-900/90 border border-emerald-500/40 flex items-center justify-between">
                        <div>
                          <div className="text-emerald-300 font-bold">Topsoil Reflectance (0 - 5 cm)</div>
                          <div className="text-[10px] text-slate-400">NDVI Biomass & Bare Soil Mineral Index</div>
                        </div>
                        <span className="text-[10px] text-amber-300 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-800">
                          Limitation: Optical cannot see 15-60cm root zone!
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed">
                      Spaceborne sensors scan huge landholdings rapidly at 10m resolution, tracking vegetation health (NDVI) and topsoil moisture. However, <strong className="text-white">optical light cannot penetrate beyond 5 millimeters into the soil</strong>.
                    </p>
                  </div>

                  {/* Right Card: The User's Reference Picture - Sub-Soil 3D Twin Architecture */}
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                      <div className="flex items-center gap-2">
                        <Layers className="w-4 h-4 text-emerald-400" />
                        <span className="text-xs font-mono font-bold text-white uppercase">
                          Figure 2: Sub-Soil 3D Twin Reference Picture
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-emerald-300 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                        Micro Depth: 0 - 60 cm (0.1 mV Precision)
                      </span>
                    </div>

                    {/* Reference Picture from user's application */}
                    <div
                      onClick={() => setIsReferenceModalOpen(true)}
                      className="w-full h-72 sm:h-80 bg-black rounded-xl border border-slate-800 overflow-hidden relative cursor-pointer group/img flex items-center justify-center"
                    >
                      <img
                        src={instantSubsoilRenderUrl}
                        alt="Sub-Soil 3D Digital Twin Reference Render"
                        loading="eager"
                        decoding="sync"
                        className="w-full h-full object-contain group-hover/img:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="px-3 py-1.5 rounded-xl bg-slate-900/90 text-white font-mono text-xs flex items-center gap-1.5 border border-slate-700">
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Click to Enlarge Reference Picture</span>
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed">
                      Our in-situ subterranean probe anchors the satellite model by directly measuring <strong className="text-white">Horizon B (15-30cm) microbial electron flux</strong> and <strong className="text-white">Horizon C (30-60cm) deep permanent carbon</strong>.
                    </p>
                  </div>

                </div>
              )}

              {/* VIEW: SATELLITE ARCHITECTURE ONLY */}
              {referenceDisplayMode === 'satellite' && (
                <div className="space-y-6">
                  <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
                      <div>
                        <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2">
                          <Satellite className="w-5 h-5 text-cyan-400" />
                          <span>Complete Spaceborne Remote Sensing Workflow</span>
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">
                          From photon emission at the Sun to top-of-atmosphere radiance, Sen2Cor BOA correction, and carbon indexing.
                        </p>
                      </div>
                      <span className="text-xs font-mono text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800">
                        Tier 3 Hybrid Verification
                      </span>
                    </div>

                    {/* Step-by-Step Flow Graphic */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      
                      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                        <div className="text-xs font-bold text-cyan-400 font-mono">01. Orbital Radiometry</div>
                        <div className="text-sm font-bold text-white">Sun-Synchronous LEO</div>
                        <p className="text-xs text-slate-400">
                          Sentinel-2 MSI registers top-of-atmosphere radiance (Level-1C) across 13 distinct spectral bands from blue (490nm) to SWIR (2190nm).
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                        <div className="text-xs font-bold text-amber-400 font-mono">02. Sen2Cor Correction</div>
                        <div className="text-sm font-bold text-white">Bottom-Of-Atmosphere (BOA)</div>
                        <p className="text-xs text-slate-400">
                          Removes Rayleigh scattering, aerosol optical depth (AOD), and thin cirrus clouds to compute pure ground-level reflectance (Level-2A).
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                        <div className="text-xs font-bold text-emerald-400 font-mono">03. Spectral Indexing</div>
                        <div className="text-sm font-bold text-white">NDVI & SWIR Soil Ratio</div>
                        <p className="text-xs text-slate-400">
                          Computes live photosynthetic biomass indices (NDVI) alongside Bare Soil Index (BSI) correlating with topsoil organic matter.
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                        <div className="text-xs font-bold text-violet-400 font-mono">04. In-Situ Probe Fusion</div>
                        <div className="text-sm font-bold text-white">Ground-Truth Anchor</div>
                        <p className="text-xs text-slate-400">
                          In-situ 60cm Platinum Bio-Redox probes validate deep microbial carbon flux, eliminating 80% of satellite model uncertainty!
                        </p>
                      </div>

                    </div>
                  </div>
                </div>
              )}

              {/* VIEW: SUBSOIL REFERENCE PICTURE ONLY */}
              {referenceDisplayMode === 'subsoil' && (
                <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 flex flex-col items-center space-y-4">
                  <div className="w-full flex items-center justify-between pb-3 border-b border-slate-800">
                    <span className="text-sm font-mono font-bold text-white">
                      Full-Resolution Reference Picture: Sub-Soil 3D Twin Architecture
                    </span>
                    <button
                      onClick={() => setIsReferenceModalOpen(true)}
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs font-bold transition-colors flex items-center gap-1.5"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Fullscreen View</span>
                    </button>
                  </div>

                  <div className="w-full max-w-4xl h-[480px] bg-black rounded-2xl border border-slate-800 overflow-hidden flex items-center justify-center">
                    <img
                      src={instantSubsoilRenderUrl}
                      alt="Sub-Soil 3D Digital Twin Reference Render"
                      loading="eager"
                      decoding="sync"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="text-xs text-slate-400 text-center max-w-2xl font-mono">
                    Keep this reference picture handy for comparing surface solar telemetry (IP67 node), root-zone platinum bio-redox sensing (Horizon B), and deep mineral-associated carbon storage (Horizon C).
                  </p>
                </div>
              )}

            </div>
          </div>
        )}

      </div>

      {/* Interactive Hotspot Inspector Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              <span>Remote Sensing Subsystem Inspector</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Select any orbital, optical, or radar component to review scientific formulas and MRV role.
            </p>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {satelliteHotspots.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedHotspotId(item.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all border ${
                  selectedHotspotId === item.id
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border-slate-200'
                }`}
              >
                {item.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Component Detailed Spec Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Main Summary */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono text-emerald-600 font-bold uppercase tracking-wider block">
                  {currentSelectedHotspot.category}
                </span>
                <h3 className="text-xl font-bold text-slate-900">
                  {currentSelectedHotspot.name}
                </h3>
              </div>
              <span className="px-3 py-1 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-mono font-bold">
                {currentSelectedHotspot.liveMetric}
              </span>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {currentSelectedHotspot.description}
            </p>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-xs font-mono font-bold text-slate-700 uppercase flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-cyan-600" />
                <span>Mathematical & Biophysical Principle:</span>
              </span>
              <code className="text-xs font-mono text-slate-800 bg-white p-2.5 rounded-xl block border border-slate-200 break-words font-semibold">
                {currentSelectedHotspot.scientificPrinciple}
              </code>
            </div>
          </div>

          {/* Technical Hardware Specs */}
          <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-slate-400">
              <span>Sensor Specifications</span>
              <Cpu className="w-4 h-4 text-cyan-400" />
            </div>

            <div className="space-y-1">
              <span className="text-slate-400 block text-[11px]">Spectral / Orbital Bandwidth:</span>
              <span className="text-emerald-400 font-bold">{currentSelectedHotspot.altitudeOrBand}</span>
            </div>

            <div className="space-y-1 pt-2">
              <span className="text-slate-400 block text-[11px]">Hardware & Optical Parameters:</span>
              <span className="text-slate-200 leading-relaxed block text-[11px]">
                {currentSelectedHotspot.technicalSpecs}
              </span>
            </div>

            <div className="pt-2 text-[10px] text-slate-500 border-t border-slate-800">
              Verified Tier-3 Ground-Truth Anchor Protocol
            </div>
          </div>

        </div>
      </div>

      {/* ================================================================= */}
      {/* CRITICAL DISADVANTAGES & BOTTLENECKS OF SATELLITE REMOTE SENSING */}
      {/* ================================================================= */}
      <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50 border-2 border-amber-300 rounded-3xl p-6 sm:p-8 space-y-6 shadow-md">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-amber-200">
          <div className="flex items-center gap-3 text-amber-950">
            <div className="p-2.5 rounded-2xl bg-amber-600 text-white shadow-md">
              <Info className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-amber-950 tracking-tight">
                {language === 'TA'
                  ? 'செயற்கைக்கோள் உணர்திறன் முறையின் முக்கிய குறைபாடுகள் & எல்லைகள்'
                  : 'Critical Disadvantages & Limitations of Satellite Remote Sensing Method'}
              </h2>
              <p className="text-xs text-amber-800 font-mono mt-0.5">
                Why spaceborne satellites provide approximate estimates only and cannot measure true sub-soil carbon
              </p>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-200/80 text-amber-900 border border-amber-300 self-start sm:self-auto">
            Satellite MRV Limitations
          </span>
        </div>

        {/* 6 Key Disadvantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          
          {/* Disadvantage 1: Approximate Only - Accurate Value Cannot Be Viewed */}
          <div className="p-5 rounded-2xl bg-white border border-amber-200 shadow-sm space-y-2.5 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 text-amber-900 font-black text-sm">
              <span className="p-1.5 bg-amber-100 text-amber-700 rounded-lg">🛰️</span>
              <span>1. Approximate Only (Accurate Value Blind)</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Spaceborne optical sensors (Sentinel-2, Landsat-9) only penetrate the topmost <strong>0 to 5 mm of surface crust</strong>. They <strong>cannot view accurate sub-soil values</strong> because over <strong>70% to 80% of permanent carbon is sequestered between 15 cm and 60 cm depth</strong> in the root zone. Satellite carbon values are purely statistical approximations, not physical measurements.
            </p>
            <div className="text-[10px] font-mono text-amber-700 bg-amber-50 p-2 rounded-lg border border-amber-100">
              Penetration: 0-5 mm skin only vs. 60cm deep sub-soil sink
            </div>
          </div>

          {/* Disadvantage 2: Climate Changes & Monsoon Cloud Obstruction */}
          <div className="p-5 rounded-2xl bg-white border border-amber-200 shadow-sm space-y-2.5 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 text-amber-900 font-black text-sm">
              <span className="p-1.5 bg-amber-100 text-amber-700 rounded-lg">⛈️</span>
              <span>2. Climate Changes & Cloud Blindness</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Due to seasonal weather shifts and climate changes, heavy <strong>monsoon cloud cover, fog, haze, and atmospheric aerosols</strong> blind optical satellites completely. In tropical agricultural regions, cloud cover can prevent clear satellite imaging for <strong>2 to 4 consecutive months</strong> during critical crop growth cycles, causing total data blackouts.
            </p>
            <div className="text-[10px] font-mono text-amber-700 bg-amber-50 p-2 rounded-lg border border-amber-100">
              Weather impact: 60-90 days cloud obstruction in rainy seasons
            </div>
          </div>

          {/* Disadvantage 3: Water Storage & Soil Moisture Distortions */}
          <div className="p-5 rounded-2xl bg-white border border-amber-200 shadow-sm space-y-2.5 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 text-amber-900 font-black text-sm">
              <span className="p-1.5 bg-amber-100 text-amber-700 rounded-lg">💧</span>
              <span>3. Water Storage & Ponding Bias</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Field water storage, flood irrigation, rainfall ponding, and varying moisture levels drastically change surface albedo and dielectric constants. Wet soil absorbs significantly more light and appears darker, misleading satellite AI models into <strong>false high or false low carbon estimates (±30% distortion)</strong>.
            </p>
            <div className="text-[10px] font-mono text-amber-700 bg-amber-50 p-2 rounded-lg border border-amber-100">
              Moisture error: Surface water saturation skews reflectance by ±30%
            </div>
          </div>

          {/* Disadvantage 4: Dense Crop Canopy Shielding */}
          <div className="p-5 rounded-2xl bg-white border border-amber-200 shadow-sm space-y-2.5 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 text-amber-900 font-black text-sm">
              <span className="p-1.5 bg-amber-100 text-amber-700 rounded-lg">🌿</span>
              <span>4. Vegetation Canopy Shielding</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              When crops, cover crops, or agroforestry trees mature, the dense vegetative green canopy forms an impenetrable visual barrier. Satellites can only see chlorophyll in leaves (NDVI), with <strong>zero line of sight to the soil below</strong>, completely concealing soil carbon changes from space.
            </p>
            <div className="text-[10px] font-mono text-amber-700 bg-amber-50 p-2 rounded-lg border border-amber-100">
              Canopy barrier: 100% optical occlusion under dense foliage
            </div>
          </div>

          {/* Disadvantage 5: Coarse Spatial Resolution */}
          <div className="p-5 rounded-2xl bg-white border border-amber-200 shadow-sm space-y-2.5 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 text-amber-900 font-black text-sm">
              <span className="p-1.5 bg-amber-100 text-amber-700 rounded-lg">📐</span>
              <span>5. Coarse 10m-30m Spatial Resolution</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              A single Sentinel-2 pixel spans <strong>100 square meters (10m × 10m)</strong>, while Landsat spans 900 sq meters (30m × 30m). This coarse averaging fails to detect micro-topography, precision organic manure bands, biochar trenches, or regenerative zero-tillage strips on smallholder farms.
            </p>
            <div className="text-[10px] font-mono text-amber-700 bg-amber-50 p-2 rounded-lg border border-amber-100">
              Pixel limit: Averages out localized farm management differences
            </div>
          </div>

          {/* Disadvantage 6: Orbital Revisit Latency */}
          <div className="p-5 rounded-2xl bg-white border border-amber-200 shadow-sm space-y-2.5 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 text-slate-800 font-black text-sm">
              <span className="p-1.5 bg-slate-100 text-slate-700 rounded-lg">⏱️</span>
              <span>6. 5 to 16 Day Revisit Latency</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Earth observation satellites pass overhead only once every 5 to 16 days. If an overpass coincides with clouds or rain, the observation window is lost for weeks. Satellites <strong>cannot capture diurnal microbial electron fluxes</strong> or rapid carbon mineralization spikes after irrigation.
            </p>
            <div className="text-[10px] font-mono text-slate-700 bg-slate-100 p-2 rounded-lg border border-slate-200">
              Temporal gap: Misses daily microbial respiration & electron flux
            </div>
          </div>

        </div>

        {/* Breakthrough Solution Banner */}
        <div className="p-4 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs border border-slate-800">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <span>
              <strong>The CarbonSense Hybrid Breakthrough:</strong> Spaceborne 10m spatial coverage coupled with in-situ 60cm Bio-Redox probes bridges all satellite blindspots, delivering 99.4% verifiable Tier-3 MRV accuracy!
            </span>
          </div>
          <button
            onClick={() => onNavigateToSlide && onNavigateToSlide(4)}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold whitespace-nowrap transition-colors"
          >
            Explore Next Slide: 3D Digital Twin →
          </button>
        </div>

      </div>

      {/* Slide Navigation Footnote Ribbon */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200">
        {onNavigateToSlide && (
          <button
            onClick={() => onNavigateToSlide(2)}
            className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous: 02 Lab Testing Method 3D Video</span>
          </button>
        )}

        {onNavigateToSlide && (
          <button
            onClick={() => onNavigateToSlide(4)}
            className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-3 shadow-lg shadow-emerald-200 transition-all hover:scale-[1.01]"
          >
            <span>Next Slide: 04 3D Sub-Soil Digital Twin</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Enlarged Reference Picture Modal */}
      {isReferenceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 text-white font-mono font-bold text-sm">
                <Layers className="w-5 h-5 text-emerald-400" />
                <span>Reference Architecture: Sub-Soil 3D Digital Twin</span>
              </div>
              <button
                onClick={() => setIsReferenceModalOpen(false)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-mono text-xs font-bold transition-colors"
              >
                Close (ESC)
              </button>
            </div>

            <div className="w-full h-[540px] bg-black rounded-2xl overflow-hidden flex items-center justify-center">
              <img
                src={instantSubsoilRenderUrl}
                alt="Enlarged Reference Model"
                loading="eager"
                decoding="sync"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-2">
              <span>Kept for reference: In-situ 60cm continuous sub-soil sensing</span>
              <span className="text-emerald-400">CarbonSense Ground-Truth Verification</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
