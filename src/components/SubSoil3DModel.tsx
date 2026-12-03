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
  Thermometer,
  Boxes,
  Film,
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Download,
  Subtitles,
  FileVideo,
} from 'lucide-react';
import { LanguageCode, TRANSLATIONS } from '../i18n/translations';
import { speakWithProperPronunciation, stopSpeech as stopSpeechUtil } from '../utils/speechUtils';
import { SUBSOIL_3D_TWIN_NARRATION } from '../i18n/voiceNarrations';
import { useInstantMediaUrl } from '../utils/mediaPreloader';

interface SubSoil3DModelProps {
  language: LanguageCode;
  liveVoltageMV?: number;
  liveMoisturePercent?: number;
  currentSocTonnage?: number;
  onNavigateToSlide?: (page: number) => void;
  isActive?: boolean;
}

export interface ComponentInspectionData {
  id: string;
  name: string;
  category: string;
  depthCm: string;
  liveValue: string;
  description: string;
  sciencePrinciple: string;
  techSpec: string;
  color: string;
  cameraPos: [number, number, number];
  targetPos: [number, number, number];
}

export const SubSoil3DModel: React.FC<SubSoil3DModelProps> = ({
  language,
  liveVoltageMV = 342.8,
  liveMoisturePercent = 28.4,
  currentSocTonnage = 42.5,
  onNavigateToSlide,
  isActive = true,
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.EN;

  // Instant pre-buffered Blob URLs for zero-latency video & poster display
  const instantVideoSrc = useInstantMediaUrl('/videos/subsoil_3d_tour.mp4');
  const instantPosterSrc = useInstantMediaUrl('/images/subsoil_3d_render.jpg');

  // View Mode: Video Walkthrough, WebGL Interactive 3D, or Ultra-HD Schematics
  const [activeMainView, setActiveMainView] = useState<'video' | 'webgl' | 'schematic'>('video');

  // Video Player State
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(true);
  const [videoProgress, setVideoProgress] = useState<number>(0);
  const [videoCurrentTime, setVideoCurrentTime] = useState<number>(0);
  const [videoDuration, setVideoDuration] = useState<number>(15);
  const [isVideoMuted, setIsVideoMuted] = useState<boolean>(true);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [showVideoCC, setShowVideoCC] = useState<boolean>(true);
  const [showVideoHUD, setShowVideoHUD] = useState<boolean>(true);
  const [isLooping, setIsLooping] = useState<boolean>(true);
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);

  // Time formatter
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Video Tour Chapter Definitions
  const videoChapters = useMemo(() => [
    {
      id: 'ch1',
      time: 0,
      endTime: 4,
      title: t.chapter1Title,
      badge: '0:00 - 0:04',
      icon: '🛰️',
      componentId: 'surface-solar-node',
      subtitleEN: 'Surface IP67 Enclosure with Solar Panel & LoRaWAN IN865 antenna broadcasting subterranean packets up to 15 km.',
      subtitleTA: 'மேற்பரப்பு IP67 சோலார் பெட்டகம் மற்றும் LoRaWAN ஆண்டெனா: 15 கி.மீ வரை நிலத்தடி தரவை அனுப்புகிறது.',
    },
    {
      id: 'ch2',
      time: 4,
      endTime: 8,
      title: t.chapter2Title,
      badge: '0:04 - 0:08',
      icon: '🌱',
      componentId: 'horizon-topsoil',
      subtitleEN: 'Horizon A (0–15 cm): Active microbial topsoil and crop rhizosphere generating rich bio-galvanic respiration.',
      subtitleTA: 'ஹொரைசன் A (0-15 செ.மீ): தாவர வேர்கள் மற்றும் நுண்ணுயிர்கள் கரிமப் பொருட்களை உடைத்து எலக்ட்ரான்களை உருவாக்கும் மேல்மண்.',
    },
    {
      id: 'ch3',
      time: 8,
      endTime: 11,
      title: t.chapter3Title,
      badge: '0:08 - 0:11',
      icon: '⚡',
      componentId: 'probe-electrode',
      subtitleEN: 'Horizon B (15–30 cm): Subterranean Platinum Bio-Redox (Eh) Electrode capturing live microbial extracellular electron transport.',
      subtitleTA: 'ஹொரைசன் B (15-30 செ.மீ): பிளாட்டினம் பயோ-ரெடாக்ஸ் (Eh) மின்முனை நுண்ணுயிர் எலக்ட்ரான் ஓட்டத்தை நொடிகள் தோறும் அளவிடுகிறது.',
    },
    {
      id: 'ch4',
      time: 11,
      endTime: 15,
      title: t.chapter4Title,
      badge: '0:11 - 0:15',
      icon: '💎',
      componentId: 'horizon-deep-sink',
      subtitleEN: 'Horizon C (30–60 cm): Deep mineral-associated organic matter (MAOM) forming permanent 100-year verifiable carbon sequestration.',
      subtitleTA: 'ஹொரைசன் C (30-60 செ.மீ): 100 ஆண்டுகளுக்கும் மேலாக பூமிக்குள் நிலையாகப் பூட்டப்படும் ஆழமான தாது கார்பன் தொட்டி.',
    },
  ], [t]);

  // Video Time Update & Chapter Sync
  const handleVideoTimeUpdate = () => {
    if (!videoRef.current) return;
    const curr = videoRef.current.currentTime;
    const dur = videoRef.current.duration || 15;
    setVideoCurrentTime(curr);
    setVideoDuration(dur);
    setVideoProgress((curr / dur) * 100);

    const currentChapter = videoChapters.findIndex(
      (ch) => curr >= ch.time && curr < ch.endTime
    );
    if (currentChapter !== -1 && currentChapter !== activeChapterIndex) {
      setActiveChapterIndex(currentChapter);
      setSelectedComponentId(videoChapters[currentChapter].componentId);
    }
  };

  // Video Seek & Chapter Selection
  const handleSeekChapter = (chapterTime: number, componentId: string) => {
    if (videoRef.current) {
      videoRef.current.currentTime = chapterTime;
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
        setIsVideoPlaying(true);
      }
    }
    setSelectedComponentId(componentId);
  };

  // Video Play/Pause toggle
  const togglePlayVideo = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setIsVideoPlaying(true);
    } else {
      videoRef.current.pause();
      setIsVideoPlaying(false);
    }
  };

  // Video Scrub
  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const newTime = (parseFloat(e.target.value) / 100) * (videoDuration || 15);
    videoRef.current.currentTime = newTime;
    setVideoCurrentTime(newTime);
    setVideoProgress(parseFloat(e.target.value));
  };

  // Speed Rate Cycle
  const cyclePlaybackRate = () => {
    if (!videoRef.current) return;
    const rates = [0.75, 1, 1.25, 1.5, 2];
    const nextIdx = (rates.indexOf(playbackRate) + 1) % rates.length;
    const nextRate = rates[nextIdx];
    videoRef.current.playbackRate = nextRate;
    setPlaybackRate(nextRate);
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

  // Jump by delta seconds
  const jumpTime = (delta: number) => {
    if (!videoRef.current) return;
    const target = Math.min(Math.max(videoRef.current.currentTime + delta, 0), videoDuration);
    videoRef.current.currentTime = target;
  };

  // Container refs
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const animationFrameIdRef = useRef<number | null>(null);

  // 3D Scene Interactive State
  const [explodeRatio, setExplodeRatio] = useState<number>(0); // 0 to 1
  const [displayMode, setDisplayMode] = useState<'realistic' | 'hologram' | 'thermal'>('realistic');
  const [isNightMode, setIsNightMode] = useState<boolean>(false);
  const [showElectronFlow, setShowElectronFlow] = useState<boolean>(true);
  const [showRadioWaves, setShowRadioWaves] = useState<boolean>(true);
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(true);
  const [simulatedMoisture, setSimulatedMoisture] = useState<number>(liveMoisturePercent);
  const [selectedComponentId, setSelectedComponentId] = useState<string>('probe-electrode');
  const [isReadingAudio, setIsReadingAudio] = useState<boolean>(false);
  const [cameraTransitioning, setCameraTransitioning] = useState<boolean>(false);

  // Dynamic calculated redox based on simulated moisture
  const dynamicRedoxMV = useMemo(() => {
    // When soil moisture rises, substrate becomes more reduced (lower mV)
    const baseline = liveVoltageMV;
    const diff = (simulatedMoisture - 28.4) * 2.8;
    return Number((baseline - diff).toFixed(1));
  }, [liveVoltageMV, simulatedMoisture]);

  // Dynamic SOC tonnage
  const dynamicSocTonnage = useMemo(() => {
    const moistureFactor = 1 + (simulatedMoisture - 28.4) * 0.005;
    return Number((currentSocTonnage * moistureFactor).toFixed(1));
  }, [currentSocTonnage, simulatedMoisture]);

  // Object groups for animation & manipulation
  const horizonATopRef = useRef<THREE.Group | null>(null);
  const horizonBMiddleRef = useRef<THREE.Group | null>(null);
  const horizonCDeepRef = useRef<THREE.Group | null>(null);
  const probeGroupRef = useRef<THREE.Group | null>(null);
  const electronParticlesRef = useRef<THREE.Points | null>(null);
  const radioWaveMeshRef = useRef<THREE.Mesh | null>(null);
  const myceliumGlowRef = useRef<THREE.LineSegments | null>(null);
  const dirLightRef = useRef<THREE.DirectionalLight | null>(null);
  const ambientLightRef = useRef<THREE.AmbientLight | null>(null);
  const subSurfacePointLightRef = useRef<THREE.PointLight | null>(null);

  // Component Inspection Catalog
  const inspectionItems: ComponentInspectionData[] = useMemo(() => [
    {
      id: 'probe-electrode',
      name: language === 'TA' ? 'பிளாட்டினம் ரெடாக்ஸ் மின்முனை (Bio-Redox Eh)' : 'Platinum Bio-Redox (Eh) Electrode',
      category: 'Electrochemical Sensing',
      depthCm: '15 - 25 cm',
      liveValue: `+${dynamicRedoxMV} mV`,
      description: language === 'TA'
        ? 'மண்ணின் நுண்ணுயிர்கள் கரிம கார்பனை உடைக்கும்போது வெளியேறும் எலக்ட்ரான்களை இந்த பிளாட்டினம் மின்முனை நேரடியாகக் கண்டறிகிறது.'
        : 'Continuous platinum ring sensor capturing extracellular electron flux generated by active soil microbial respiration and carbon mineralization.',
      sciencePrinciple: 'Nernst Equation: Eh = E0 - (RT/nF) ln([Red]/[Ox]). Direct correlation with microbial carbon flux.',
      techSpec: '99.95% Pure Platinum Ring • Ag/AgCl reference junction • Resolution: 0.1 mV • Anti-polarization coating',
      color: '#10b981',
      cameraPos: [0.6, -0.4, 1.4],
      targetPos: [0, -0.6, 0],
    },
    {
      id: 'tdr-waveguide',
      name: language === 'TA' ? 'TDR மின்கடத்தா ஈரப்பதம் வழிகாட்டி' : 'High-Frequency TDR Moisture Waveguide',
      category: 'Dielectric Waveguide',
      depthCm: '0 - 15 cm',
      liveValue: `${simulatedMoisture.toFixed(1)}% VWC`,
      description: language === 'TA'
        ? 'மண்ணின் மின்கடத்தா மாறிலியை உயர் அதிர்வெண் மின்காந்த அலைகள் மூலம் அளந்து துல்லியமான ஈரப்பதத்தை வழங்குகிறது.'
        : 'Time-Domain Reflectometry 100MHz electromagnetic pulse waveguide measuring bulk dielectric permittivity for real-time volumetric water content.',
      sciencePrinciple: 'Topp Equation: VWC = -0.053 + 0.0292*Ka - 5.5e-4*Ka^2 + 4.3e-6*Ka^3.',
      techSpec: '316L Stainless Steel Twin Rods • Response: 150ps • Accuracy: ±1.2% VWC • Temp-compensated',
      color: '#06b6d4',
      cameraPos: [0.8, 0.2, 1.3],
      targetPos: [0, -0.15, 0],
    },
    {
      id: 'surface-node',
      name: language === 'TA' ? 'ESP32-S3 எட்ஜ் AI ஸ்மார்ட் நோடு' : 'ESP32-S3 Edge AI Field Enclosure',
      category: 'Edge Compute & Crypto',
      depthCm: '+18 cm (Above Ground)',
      liveValue: 'LoRaWAN IN865 Online',
      description: language === 'TA'
        ? 'வானிலை எதிர்ப்பு IP67 பெட்டியில் ESP32-S3 நுண்செயலி மற்றும் ATECC608A பாதுகாப்பான கிரிப்டோ சிப் இயங்குகிறது.'
        : 'Weatherproof IP67 ASA industrial enclosure housing ESP32-S3 Dual-Core Xtensa LX7 MCU and ATECC608A hardware cryptographic co-processor.',
      sciencePrinciple: 'Zero-Knowledge cryptographic signing (ECDSA P-256) ensures tamper-proof MRV verification.',
      techSpec: 'Dual-Core 240MHz • 8MB PSRAM • ATECC608A Secure Element • IP67 Enclosure • LiFePO4 battery',
      color: '#3b82f6',
      cameraPos: [0.5, 1.2, 1.2],
      targetPos: [0, 0.6, 0],
    },
    {
      id: 'solar-harvester',
      name: language === 'TA' ? 'சூரிய ஆற்றல் சேகரிப்பான் & ஆண்டெனா' : 'Solar Energy Harvester & LoRa Antenna',
      category: 'Energy & Telemetry',
      depthCm: '+25 cm (Apex)',
      liveValue: '4.18V / RSSI -68 dBm',
      description: language === 'TA'
        ? 'சூரிய ஒளியிலிருந்து தொடர்ச்சியான மின்சக்தியை உற்பத்தி செய்து, லோராவான் அலைவரிசை மூலம் 10 கி.மீ தூரம் வரை தரவை அனுப்புகிறது.'
        : 'Top monocrystalline photovoltaic panel paired with high-gain 868/865 MHz omni-directional antenna for self-powered autonomous telemetry.',
      sciencePrinciple: 'Maximum Power Point Tracking (MPPT) with ultra-low sleep current (15μA deep sleep).',
      techSpec: '5V 250mA Monocrystalline PV • LiFePO4 3200mAh • 3dBi Omni Antenna • Mesh range up to 10km',
      color: '#f59e0b',
      cameraPos: [0.4, 1.5, 1.0],
      targetPos: [0, 0.8, 0],
    },
    {
      id: 'horizon-topsoil',
      name: language === 'TA' ? 'ஹொரைசன் A: மேல்மண் அடுக்கு (0 - 15 cm)' : 'Horizon A: Active Topsoil Layer (0 - 15 cm)',
      category: 'Soil Stratigraphy',
      depthCm: '0 - 15 cm',
      liveValue: '2.41% SOC (Active)',
      description: language === 'TA'
        ? 'அதிக நுண்ணுயிர்கள் மற்றும் கரிம கழிவுகள் நிறைந்த மேல்மண். இங்கு கார்பன் மற்றும் எலக்ட்ரான் பரிமாற்றம் வேகமாக நிகழ்கிறது.'
        : 'Aerated organic loam stratum teeming with active microbes, humus particles, and primary root crowns with rapid biochemical cycling.',
      sciencePrinciple: 'Microbial biomass carbon (MBC) turnover and labile organic fractions driving continuous soil respiration.',
      techSpec: 'Bulk Density: 1.28 g/cm³ • pH: 6.8 • C:N Ratio: 11.4 • High cation exchange capacity',
      color: '#854d0e',
      cameraPos: [1.4, 0.1, 1.6],
      targetPos: [0, 0, 0],
    },
    {
      id: 'horizon-rhizosphere',
      name: language === 'TA' ? 'ஹொரைசன் B: வேர் மண்டலம் (15 - 30 cm)' : 'Horizon B: Rhizosphere & Redox Zone (15 - 30 cm)',
      category: 'Rhizosphere Ecology',
      depthCm: '15 - 30 cm',
      liveValue: `Eh +${dynamicRedoxMV} mV`,
      description: language === 'TA'
        ? 'வேர்கள் மற்றும் பூஞ்சை இழைகள் இணைந்து எலக்ட்ரான்களை உருவாக்கும் பகுதி. இதுவே நமது சென்சாரின் முக்கிய அளவீட்டுப் பகுதி.'
        : 'Dynamic root exudate zone where mycorrhizal hyphae form natural bio-electrochemical electron transport networks directly feeding probe.',
      sciencePrinciple: 'Root exudates (malate, citrate, glucose) donate electrons to microbial consortia, modulating soil redox potential.',
      techSpec: 'Bulk Density: 1.34 g/cm³ • Microbial count: 1.2e8 CFU/g • High mycorrhizal colonization',
      color: '#a16207',
      cameraPos: [1.5, -0.4, 1.6],
      targetPos: [0, -0.5, 0],
    },
    {
      id: 'horizon-deep-sink',
      name: language === 'TA' ? 'ஹொரைசன் C: ஆழமான நிலையான கார்பன் தொட்டி (30 - 60 cm)' : 'Horizon C: Deep Carbon Sink (30 - 60 cm)',
      category: 'Permanent Sequestration',
      depthCm: '30 - 60 cm',
      liveValue: `${dynamicSocTonnage} T/Ha Locked`,
      description: language === 'TA'
        ? 'ஆழமான களிமண் தாதுக்களுடன் பிணைக்கப்பட்ட நீண்ட கால நிலையான கார்பன். இது நூறு ஆண்டுகளுக்கு மேல் வளிமண்டலத்திற்கு தப்பாது.'
        : 'Recalcitrant mineral-associated organic matter (MAOM) bound to clay surfaces, providing long-term permanent MRV carbon credits.',
      sciencePrinciple: 'Organo-mineral complexes resistant to rapid microbial decay, forming verifiable 100-year permanent carbon storage.',
      techSpec: 'Bulk Density: 1.42 g/cm³ • High clay content (42%) • Very low oxygen diffusion • Deep root carbon traps',
      color: '#713f12',
      cameraPos: [1.6, -1.0, 1.6],
      targetPos: [0, -1.0, 0],
    },
  ], [language, dynamicRedoxMV, simulatedMoisture, dynamicSocTonnage]);

  // Selected item object
  const currentSelected = useMemo(() => {
    return inspectionItems.find((item) => item.id === selectedComponentId) || inspectionItems[0];
  }, [inspectionItems, selectedComponentId]);

  // Speech narrator readout across all 7 implemented languages
  const handleToggleAudioNarration = () => {
    if (isReadingAudio) {
      stopSpeechUtil();
      setIsReadingAudio(false);
      return;
    }

    setIsReadingAudio(true);

    const speechScript = SUBSOIL_3D_TWIN_NARRATION[language] || SUBSOIL_3D_TWIN_NARRATION.EN;

    speakWithProperPronunciation(speechScript, language, {
      onEnd: () => setIsReadingAudio(false),
      onError: () => setIsReadingAudio(false),
    });
  };

  // Cleanup speech on unmount or when navigating away
  useEffect(() => {
    if (!isActive) {
      stopSpeechUtil();
      setIsReadingAudio(false);
    }
  }, [isActive]);

  useEffect(() => {
    return () => {
      stopSpeechUtil();
    };
  }, []);

  // Keep video pre-buffered in background and start immediately when slide becomes active
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isActive && activeMainView === 'video') {
      if (isVideoPlaying) {
        vid.play().catch(() => {});
      }
    } else {
      if (!vid.paused) {
        vid.pause();
      }
    }
  }, [isActive, activeMainView, instantVideoSrc]);

  // -------------------------------------------------------------
  // THREE.JS INITIALIZATION & SCENE SETUP
  // -------------------------------------------------------------
  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight || 560;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(isNightMode ? 0x090d16 : 0xf8fafc);
    if (!isNightMode) {
      scene.fog = new THREE.FogExp2(0xf8fafc, 0.08);
    } else {
      scene.fog = new THREE.FogExp2(0x090d16, 0.12);
    }

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(2.4, 1.4, 2.6);
    cameraRef.current = camera;

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    rendererRef.current = renderer;

    // Clear mount container
    mountRef.current.innerHTML = '';
    mountRef.current.appendChild(renderer.domElement);

    // 4. OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 1.2;
    controls.maxDistance = 6.0;
    controls.maxPolarAngle = Math.PI / 2 + 0.15; // Allow looking slightly upward from ground
    controls.target.set(0, -0.2, 0);
    controlsRef.current = controls;

    // 5. Lighting
    const ambientLight = new THREE.AmbientLight(
      isNightMode ? 0x223355 : 0xffffff,
      isNightMode ? 0.6 : 0.85
    );
    scene.add(ambientLight);
    ambientLightRef.current = ambientLight;

    const dirLight = new THREE.DirectionalLight(0xfff7ed, isNightMode ? 0.8 : 1.6);
    dirLight.position.set(3.5, 4.5, 3.0);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.camera.near = 0.5;
    dirLight.shadow.camera.far = 12;
    dirLight.shadow.bias = -0.0005;
    scene.add(dirLight);
    dirLightRef.current = dirLight;

    // Sub-surface glowing illumination (simulating bio-luminescent electron potential)
    const subSurfacePointLight = new THREE.PointLight(0x10b981, isNightMode ? 2.5 : 1.2, 3.0);
    subSurfacePointLight.position.set(0, -0.6, 0);
    scene.add(subSurfacePointLight);
    subSurfacePointLightRef.current = subSurfacePointLight;

    // Sky soft fill light
    const hemiLight = new THREE.HemisphereLight(0xbae6fd, 0x334155, 0.4);
    scene.add(hemiLight);

    // -------------------------------------------------------------
    // BUILD THE 3D GEOMETRIC ELEMENTS
    // -------------------------------------------------------------

    // Helper textures / materials generator
    const makeNoiseTexture = (baseHex: string, grainHex: string) => {
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = baseHex;
      ctx.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 400; i++) {
        const x = Math.random() * 128;
        const y = Math.random() * 128;
        const r = Math.random() * 2 + 0.5;
        ctx.fillStyle = grainHex;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(2, 2);
      return tex;
    };

    const soilTexTop = makeNoiseTexture('#2e1a12', '#452618');
    const soilTexMid = makeNoiseTexture('#4a2e1d', '#5c3824');
    const soilTexDeep = makeNoiseTexture('#1f130e', '#2e1910');

    // Soil Block Dimensions: 1.2m width x 1.2m depth
    const blockWidth = 1.3;
    const blockDepth = 1.3;

    // A. Horizon A Group (0 to 15 cm -> height 0.35 in 3D units, y from 0 to -0.35)
    const horizonAGroup = new THREE.Group();
    horizonATopRef.current = horizonAGroup;
    scene.add(horizonAGroup);

    const horizonAMat = new THREE.MeshStandardMaterial({
      color: 0x3b2317,
      map: soilTexTop,
      roughness: 0.9,
      metalness: 0.05,
    });
    const horizonAGeom = new THREE.BoxGeometry(blockWidth, 0.35, blockDepth);
    const horizonAMesh = new THREE.Mesh(horizonAGeom, horizonAMat);
    horizonAMesh.position.y = -0.175;
    horizonAMesh.receiveShadow = true;
    horizonAMesh.castShadow = true;
    horizonAGroup.add(horizonAMesh);

    // Add Surface Soil Top Crust & Green Seedling Plants on Top
    const surfaceCrustMat = new THREE.MeshStandardMaterial({
      color: 0x24150e,
      roughness: 0.95,
    });
    const surfaceCrustGeom = new THREE.BoxGeometry(blockWidth * 1.01, 0.04, blockDepth * 1.01);
    const surfaceCrustMesh = new THREE.Mesh(surfaceCrustGeom, surfaceCrustMat);
    surfaceCrustMesh.position.y = 0.01;
    surfaceCrustMesh.receiveShadow = true;
    horizonAGroup.add(surfaceCrustMesh);

    // Green Crop Seedlings on Top Surface
    const sproutMat = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      roughness: 0.4,
      metalness: 0.1,
    });
    const sproutStemMat = new THREE.MeshStandardMaterial({
      color: 0x16a34a,
      roughness: 0.6,
    });

    const plantPositions = [
      [-0.45, -0.4], [0.45, -0.4], [-0.4, 0.45], [0.4, 0.45],
      [-0.2, -0.45], [0.2, -0.45], [-0.45, 0.1], [0.45, 0.1],
      [-0.25, 0.35], [0.25, 0.35],
    ];

    plantPositions.forEach(([px, pz]) => {
      const plantGroup = new THREE.Group();
      plantGroup.position.set(px, 0.02, pz);

      // Tiny Stem
      const stemGeom = new THREE.CylinderGeometry(0.008, 0.01, 0.09, 6);
      const stemMesh = new THREE.Mesh(stemGeom, sproutStemMat);
      stemMesh.position.y = 0.045;
      plantGroup.add(stemMesh);

      // Two Leaves
      const leafGeom = new THREE.SphereGeometry(0.035, 6, 4);
      leafGeom.scale(1.4, 0.25, 0.7);

      const leaf1 = new THREE.Mesh(leafGeom, sproutMat);
      leaf1.position.set(0.025, 0.08, 0);
      leaf1.rotation.z = -0.4;
      plantGroup.add(leaf1);

      const leaf2 = new THREE.Mesh(leafGeom, sproutMat);
      leaf2.position.set(-0.025, 0.08, 0);
      leaf2.rotation.z = 0.4;
      plantGroup.add(leaf2);

      horizonAGroup.add(plantGroup);
    });

    // B. Horizon B Group (15 to 30 cm -> height 0.4 in 3D units, y from -0.35 to -0.75)
    const horizonBGroup = new THREE.Group();
    horizonBMiddleRef.current = horizonBGroup;
    scene.add(horizonBGroup);

    const horizonBMat = new THREE.MeshStandardMaterial({
      color: 0x543621,
      map: soilTexMid,
      roughness: 0.85,
      metalness: 0.05,
    });
    const horizonBGeom = new THREE.BoxGeometry(blockWidth, 0.4, blockDepth);
    const horizonBMesh = new THREE.Mesh(horizonBGeom, horizonBMat);
    horizonBMesh.position.y = -0.55;
    horizonBMesh.receiveShadow = true;
    horizonBMesh.castShadow = true;
    horizonBGroup.add(horizonBMesh);

    // Glowing Mycorrhizal Network lines in Horizon B
    const mycorrhizalPts: THREE.Vector3[] = [];
    for (let i = 0; i < 30; i++) {
      const startX = (Math.random() - 0.5) * 0.9;
      const startY = -0.4 - Math.random() * 0.3;
      const startZ = (Math.random() - 0.5) * 0.9;
      const endX = startX + (Math.random() - 0.5) * 0.3;
      const endY = startY + (Math.random() - 0.5) * 0.15;
      const endZ = startZ + (Math.random() - 0.5) * 0.3;
      mycorrhizalPts.push(new THREE.Vector3(startX, startY, startZ));
      mycorrhizalPts.push(new THREE.Vector3(endX, endY, endZ));
    }
    const mycoGeom = new THREE.BufferGeometry().setFromPoints(mycorrhizalPts);
    const mycoMat = new THREE.LineBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.5,
      linewidth: 1.5,
    });
    const mycoLines = new THREE.LineSegments(mycoGeom, mycoMat);
    horizonBGroup.add(mycoLines);
    myceliumGlowRef.current = mycoLines;

    // C. Horizon C Group (30 to 60 cm -> height 0.5 in 3D units, y from -0.75 to -1.25)
    const horizonCGroup = new THREE.Group();
    horizonCDeepRef.current = horizonCGroup;
    scene.add(horizonCGroup);

    const horizonCMat = new THREE.MeshStandardMaterial({
      color: 0x22150f,
      map: soilTexDeep,
      roughness: 0.95,
      metalness: 0.1,
    });
    const horizonCGeom = new THREE.BoxGeometry(blockWidth, 0.5, blockDepth);
    const horizonCMesh = new THREE.Mesh(horizonCGeom, horizonCMat);
    horizonCMesh.position.y = -1.0;
    horizonCMesh.receiveShadow = true;
    horizonCMesh.castShadow = true;
    horizonCGroup.add(horizonCMesh);

    // Add deep mineral carbon nodules in Horizon C
    const noduleMat = new THREE.MeshStandardMaterial({
      color: 0x110906,
      roughness: 0.6,
      metalness: 0.2,
    });
    for (let i = 0; i < 18; i++) {
      const noduleGeom = new THREE.DodecahedronGeometry(0.035 + Math.random() * 0.03);
      const noduleMesh = new THREE.Mesh(noduleGeom, noduleMat);
      noduleMesh.position.set(
        (Math.random() - 0.5) * 0.9,
        -0.85 - Math.random() * 0.3,
        (Math.random() - 0.5) * 0.9
      );
      noduleMesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      horizonCGroup.add(noduleMesh);
    }

    // Strata Depth Guide Marks on the side face (Cutaway profile)
    const makeStrataTag = (text: string, posY: number) => {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 64;
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
      ctx.roundRect(4, 4, 248, 56, 12);
      ctx.fill();
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 3;
      ctx.roundRect(4, 4, 248, 56, 12);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 128, 32);

      const tex = new THREE.CanvasTexture(canvas);
      const tagMat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        side: THREE.DoubleSide,
      });
      const tagGeom = new THREE.PlaneGeometry(0.42, 0.11);
      const tagMesh = new THREE.Mesh(tagGeom, tagMat);
      tagMesh.position.set(blockWidth / 2 + 0.02, posY, 0);
      tagMesh.rotation.y = Math.PI / 2;
      return tagMesh;
    };

    horizonAGroup.add(makeStrataTag('0 - 15 cm: Topsoil', -0.17));
    horizonBGroup.add(makeStrataTag('15 - 30 cm: Rhizosphere', -0.55));
    horizonCGroup.add(makeStrataTag('30 - 60 cm: Deep Sink', -1.0));

    // -------------------------------------------------------------
    // D. CENTRAL SENSOR PROBE & SURFACE FIELD NODE ASSEMBLY
    // -------------------------------------------------------------
    const probeGroup = new THREE.Group();
    probeGroupRef.current = probeGroup;
    scene.add(probeGroup);

    // 1. Stainless Steel Probe Shaft (from +0.1 down to -1.25)
    const shaftMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.85,
      roughness: 0.25,
    });
    const shaftGeom = new THREE.CylinderGeometry(0.025, 0.025, 1.35, 24);
    const shaftMesh = new THREE.Mesh(shaftGeom, shaftMat);
    shaftMesh.position.y = -0.575;
    shaftMesh.castShadow = true;
    probeGroup.add(shaftMesh);

    // Probe Tip Cone
    const tipMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: 0.9,
      roughness: 0.2,
    });
    const tipGeom = new THREE.ConeGeometry(0.025, 0.09, 24);
    const tipMesh = new THREE.Mesh(tipGeom, tipMat);
    tipMesh.rotation.x = Math.PI;
    tipMesh.position.y = -1.29;
    probeGroup.add(tipMesh);

    // 2. High-Frequency TDR Moisture Prongs (Waveguide at y = -0.15)
    const tdrRingMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      metalness: 0.8,
      roughness: 0.2,
      emissive: 0x0891b2,
      emissiveIntensity: 0.4,
    });
    const tdrRingGeom = new THREE.CylinderGeometry(0.033, 0.033, 0.08, 24);
    const tdrRingMesh = new THREE.Mesh(tdrRingGeom, tdrRingMat);
    tdrRingMesh.position.y = -0.18;
    probeGroup.add(tdrRingMesh);

    // TDR Twin Waveguide Prongs
    const prongGeom = new THREE.CylinderGeometry(0.005, 0.005, 0.22, 12);
    const prong1 = new THREE.Mesh(prongGeom, shaftMat);
    prong1.position.set(0.04, -0.22, 0);
    probeGroup.add(prong1);

    const prong2 = new THREE.Mesh(prongGeom, shaftMat);
    prong2.position.set(-0.04, -0.22, 0);
    probeGroup.add(prong2);

    // 3. Platinum Bio-Redox Eh Electrode Ring (at y = -0.58)
    const platinumMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      metalness: 0.95,
      roughness: 0.1,
      emissive: 0x10b981,
      emissiveIntensity: 0.7,
    });
    const platinumGeom = new THREE.CylinderGeometry(0.034, 0.034, 0.07, 24);
    const platinumMesh = new THREE.Mesh(platinumGeom, platinumMat);
    platinumMesh.position.y = -0.58;
    probeGroup.add(platinumMesh);

    // Glowing Torus ring around platinum electrode
    const glowRingGeom = new THREE.TorusGeometry(0.052, 0.008, 12, 32);
    const glowRingMat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.85,
    });
    const glowRingMesh = new THREE.Mesh(glowRingGeom, glowRingMat);
    glowRingMesh.position.y = -0.58;
    glowRingMesh.rotation.x = Math.PI / 2;
    probeGroup.add(glowRingMesh);

    // 4. Deep Carbon Impedance & Thermocouple Sensor Ring (at y = -0.98)
    const deepSensorMat = new THREE.MeshStandardMaterial({
      color: 0xeab308,
      metalness: 0.9,
      roughness: 0.15,
      emissive: 0xca8a04,
      emissiveIntensity: 0.5,
    });
    const deepSensorGeom = new THREE.CylinderGeometry(0.032, 0.032, 0.06, 24);
    const deepSensorMesh = new THREE.Mesh(deepSensorGeom, deepSensorMat);
    deepSensorMesh.position.y = -0.98;
    probeGroup.add(deepSensorMesh);

    // 5. Surface IP67 Field Enclosure (Node Head at y = +0.32)
    const enclosureGroup = new THREE.Group();
    enclosureGroup.position.set(0, 0.28, 0);

    // ASA Weatherproof Housing Body
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.3,
      roughness: 0.4,
    });
    const bodyGeom = new THREE.BoxGeometry(0.24, 0.22, 0.18);
    const bodyMesh = new THREE.Mesh(bodyGeom, bodyMat);
    bodyMesh.castShadow = true;
    enclosureGroup.add(bodyMesh);

    // OLED Screen on front of housing
    const oledMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.2,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
    });
    const oledGeom = new THREE.PlaneGeometry(0.12, 0.07);
    const oledMesh = new THREE.Mesh(oledGeom, oledMat);
    oledMesh.position.set(0, 0.01, 0.091);
    enclosureGroup.add(oledMesh);

    // LED Status Heartbeat Indicator
    const ledMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
    const ledGeom = new THREE.SphereGeometry(0.008, 12, 12);
    const ledMesh = new THREE.Mesh(ledGeom, ledMat);
    ledMesh.position.set(0.07, 0.06, 0.092);
    enclosureGroup.add(ledMesh);

    // Solar PV Harvester Panel on top cap
    const solarMat = new THREE.MeshStandardMaterial({
      color: 0x172554,
      metalness: 0.85,
      roughness: 0.15,
      emissive: 0x1e3a8a,
      emissiveIntensity: 0.2,
    });
    const solarGeom = new THREE.BoxGeometry(0.26, 0.02, 0.20);
    const solarMesh = new THREE.Mesh(solarGeom, solarMat);
    solarMesh.position.y = 0.12;
    enclosureGroup.add(solarMesh);

    // LoRaWAN Fiberglass Omni Antenna
    const antMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.4,
      roughness: 0.3,
    });
    const antGeom = new THREE.CylinderGeometry(0.007, 0.009, 0.35, 12);
    const antMesh = new THREE.Mesh(antGeom, antMat);
    antMesh.position.set(0.08, 0.29, -0.05);
    enclosureGroup.add(antMesh);

    probeGroup.add(enclosureGroup);

    // 6. Concentric LoRaWAN Radio Wave Propagation Ring
    const waveGeom = new THREE.TorusGeometry(0.12, 0.006, 8, 32);
    const waveMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.8,
    });
    const waveMesh = new THREE.Mesh(waveGeom, waveMat);
    waveMesh.position.set(0.08, 0.75, -0.05);
    waveMesh.rotation.x = Math.PI / 2;
    scene.add(waveMesh);
    radioWaveMeshRef.current = waveMesh;

    // -------------------------------------------------------------
    // E. ANIMATED BIO-ELECTROCHEMICAL ELECTRON PARTICLES ($e^-$ Flow)
    // -------------------------------------------------------------
    const particleCount = 200;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleTargetDistances = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      // Spawn particles distributed in the rhizosphere around the probe (-0.4 to -0.7)
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.12 + Math.random() * 0.45;
      particlePositions[i * 3] = Math.cos(angle) * radius;
      particlePositions[i * 3 + 1] = -0.45 - Math.random() * 0.25;
      particlePositions[i * 3 + 2] = Math.sin(angle) * radius;
      particleTargetDistances[i] = radius;
    }

    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0x34d399,
      size: 0.025,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
    });

    const electronParticles = new THREE.Points(particleGeom, particleMat);
    scene.add(electronParticles);
    electronParticlesRef.current = electronParticles;

    // -------------------------------------------------------------
    // ANIMATION RENDER LOOP
    // -------------------------------------------------------------
    let clock = new THREE.Clock();
    let waveScale = 1.0;

    const animate = () => {
      animationFrameIdRef.current = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Controls update
      controls.update();

      // Auto rotation if enabled and not currently transitioning
      if (isAutoRotating && !cameraTransitioning) {
        scene.rotation.y = elapsedTime * 0.08;
      }

      // Animated Radio Waves from LoRa Antenna
      if (radioWaveMeshRef.current && showRadioWaves) {
        waveScale += 0.02;
        if (waveScale > 4.5) waveScale = 1.0;
        radioWaveMeshRef.current.scale.set(waveScale, waveScale, waveScale);
        (radioWaveMeshRef.current.material as THREE.MeshBasicMaterial).opacity = Math.max(
          0,
          1 - waveScale / 4.5
        );
        radioWaveMeshRef.current.visible = true;
      } else if (radioWaveMeshRef.current) {
        radioWaveMeshRef.current.visible = false;
      }

      // Animated Electron Flux Particles flowing into the Platinum Electrode
      if (electronParticlesRef.current && showElectronFlow) {
        const positions = electronParticlesRef.current.geometry.attributes.position.array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          const px = positions[i * 3];
          const pz = positions[i * 3 + 2];
          const currentDist = Math.sqrt(px * px + pz * pz);

          // Inward migration towards electrode at center (0, -0.58, 0)
          if (currentDist > 0.04) {
            positions[i * 3] -= (px / currentDist) * 0.003;
            positions[i * 3 + 2] -= (pz / currentDist) * 0.003;
            // Slight vertical drift towards probe electrode
            positions[i * 3 + 1] += (-0.58 - positions[i * 3 + 1]) * 0.015;
          } else {
            // Respawn on outer edge
            const angle = Math.random() * Math.PI * 2;
            const newRadius = 0.2 + Math.random() * 0.4;
            positions[i * 3] = Math.cos(angle) * newRadius;
            positions[i * 3 + 1] = -0.42 - Math.random() * 0.3;
            positions[i * 3 + 2] = Math.sin(angle) * newRadius;
          }
        }
        electronParticlesRef.current.geometry.attributes.position.needsUpdate = true;
        electronParticlesRef.current.visible = true;
      } else if (electronParticlesRef.current) {
        electronParticlesRef.current.visible = false;
      }

      // Mycelium network subtle pulsing
      if (myceliumGlowRef.current) {
        const mat = myceliumGlowRef.current.material as THREE.LineBasicMaterial;
        mat.opacity = 0.35 + Math.sin(elapsedTime * 3) * 0.2;
      }

      // Subsurface Point light intensity pulse
      if (subSurfacePointLightRef.current) {
        subSurfacePointLightRef.current.intensity =
          (isNightMode ? 2.5 : 1.2) + Math.sin(elapsedTime * 2.5) * 0.3;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!mountRef.current || !renderer || !camera) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
      renderer.dispose();
    };
  }, [isNightMode]);

  // -------------------------------------------------------------
  // UPDATE EXPLODE STRATA SEPARATION
  // -------------------------------------------------------------
  useEffect(() => {
    if (!horizonATopRef.current || !horizonBMiddleRef.current || !horizonCDeepRef.current) return;

    // Explode offsets:
    // Horizon A moves UP by explodeRatio * 0.4
    // Horizon B stays relatively centered or moves slightly up
    // Horizon C moves DOWN by explodeRatio * 0.45
    horizonATopRef.current.position.y = explodeRatio * 0.45;
    horizonBMiddleRef.current.position.y = 0;
    horizonCDeepRef.current.position.y = -explodeRatio * 0.5;
  }, [explodeRatio]);

  // -------------------------------------------------------------
  // UPDATE DISPLAY MODE (Realistic vs Hologram vs Thermal)
  // -------------------------------------------------------------
  useEffect(() => {
    if (!sceneRef.current) return;

    sceneRef.current.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        if (displayMode === 'hologram') {
          if (child.material && !Array.isArray(child.material)) {
            child.material.wireframe = true;
            if ('color' in child.material) {
              child.material.color.set(0x06b6d4);
            }
          }
        } else if (displayMode === 'thermal') {
          if (child.material && !Array.isArray(child.material)) {
            child.material.wireframe = false;
            // Thermal color spectrum: shallow is warm orange, mid is green, deep is cold blue
            if ('color' in child.material) {
              const y = child.getWorldPosition(new THREE.Vector3()).y;
              if (y > -0.3) {
                child.material.color.set(0xf97316); // Warm surface
              } else if (y > -0.7) {
                child.material.color.set(0x10b981); // Active rhizosphere
              } else {
                child.material.color.set(0x3b82f6); // Cold dense mineral
              }
            }
          }
        } else {
          // Realistic mode: restore wireframe false
          if (child.material && !Array.isArray(child.material)) {
            child.material.wireframe = false;
          }
        }
      }
    });
  }, [displayMode]);

  // -------------------------------------------------------------
  // SMOOTH CAMERA TRANSITION HELPER
  // -------------------------------------------------------------
  const transitionCameraTo = (
    camPos: [number, number, number],
    targetPos: [number, number, number]
  ) => {
    if (!cameraRef.current || !controlsRef.current) return;

    setCameraTransitioning(true);
    const startCamPos = cameraRef.current.position.clone();
    const endCamPos = new THREE.Vector3(...camPos);
    const startTarget = controlsRef.current.target.clone();
    const endTarget = new THREE.Vector3(...targetPos);

    let progress = 0;
    const durationMs = 600;
    const startTime = performance.now();

    const step = (now: number) => {
      progress = Math.min(1, (now - startTime) / durationMs);
      const ease = 0.5 - Math.cos(progress * Math.PI) / 2; // smooth ease-in-out

      cameraRef.current?.position.lerpVectors(startCamPos, endCamPos, ease);
      controlsRef.current?.target.lerpVectors(startTarget, endTarget, ease);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCameraTransitioning(false);
      }
    };

    requestAnimationFrame(step);
  };

  // Preset Views Switcher
  const handleSelectPresetView = (view: 'isometric' | 'cutaway' | 'probe' | 'node' | 'deepsink') => {
    setIsAutoRotating(false);
    if (view === 'isometric') {
      transitionCameraTo([2.2, 1.4, 2.4], [0, -0.2, 0]);
    } else if (view === 'cutaway') {
      transitionCameraTo([0.1, -0.3, 2.6], [0, -0.4, 0]);
    } else if (view === 'probe') {
      transitionCameraTo([0.5, -0.4, 1.1], [0, -0.55, 0]);
    } else if (view === 'node') {
      transitionCameraTo([0.4, 0.9, 0.9], [0, 0.45, 0]);
    } else if (view === 'deepsink') {
      transitionCameraTo([1.2, -1.0, 1.4], [0, -0.95, 0]);
    }
  };

  // Inspect Component Selection
  const handleSelectComponent = (item: ComponentInspectionData) => {
    setSelectedComponentId(item.id);
    setIsAutoRotating(false);
    transitionCameraTo(item.cameraPos, item.targetPos);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* 1. Header Banner & Audio Narrator */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-50 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-700 font-bold uppercase tracking-wider">
              <Boxes className="w-4 h-4 text-emerald-600 animate-spin-slow" />
              <span>SLIDE 04 • 3D SUB-SOIL DIGITAL TWIN ARCHITECTURE</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
              {language === 'TA'
                ? '3D சப்-சாயில் கார்பன் டிஜிட்டல் ட்வின் மாதிரி'
                : '3D Sub-Soil Carbon Intelligence Digital Twin'}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {language === 'TA'
                ? 'பூமியின் மேற்பரப்பிலிருந்து 60 செ.மீ ஆழம் வரை மண் அடுக்குகள் மற்றும் பயோ-எலக்ட்ரோகெமிக்கல் சென்சார் அமைப்பை நேரலையாக ஆராயுங்கள்.'
                : 'Interactive 3D cross-sectional digital twin of deep soil strata, platinum bio-redox electrodes, and ESP32-S3 edge telemetry.'}
            </p>
          </div>

          {/* Voice Narrator Readout Button */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleToggleAudioNarration}
              className={`px-5 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider flex items-center gap-2.5 transition-all shadow-md ${
                isReadingAudio
                  ? 'bg-rose-600 text-white animate-pulse shadow-rose-200'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-200'
              }`}
            >
              {isReadingAudio ? (
                <>
                  <VolumeX className="w-4 h-4" />
                  <span>{language === 'TA' ? 'விளக்கத்தை நிறுத்து' : 'Stop Narration'}</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4" />
                  <span>{language === 'TA' ? '3D மாதிரி விளக்கம் கேள்' : 'Listen to 3D Twin Overview'}</span>
                </>
              )}
            </button>

            {/* Reset View Button */}
            <button
              onClick={() => {
                setExplodeRatio(0);
                setIsAutoRotating(true);
                transitionCameraTo([2.4, 1.4, 2.6], [0, -0.2, 0]);
              }}
              title="Reset 3D Camera & Layers"
              className="px-4 py-3 rounded-2xl border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-xs flex items-center gap-2 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="hidden sm:inline">{language === 'TA' ? 'மீட்டமை' : 'Reset View'}</span>
            </button>
          </div>
        </div>

        {/* Live Key Metrics Quick Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-100">
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
              <span>Bio-Redox (Eh)</span>
              <Activity className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="text-lg font-black text-slate-900 mt-1 font-mono">
              +{dynamicRedoxMV} mV
            </div>
            <div className="text-[10px] text-emerald-600 font-bold mt-0.5">Microbial Electron Flux</div>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
              <span>Soil Moisture</span>
              <Droplets className="w-3.5 h-3.5 text-cyan-600" />
            </div>
            <div className="text-lg font-black text-slate-900 mt-1 font-mono">
              {simulatedMoisture.toFixed(1)}% VWC
            </div>
            <div className="text-[10px] text-cyan-600 font-bold mt-0.5">TDR Dielectric Reading</div>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
              <span>Carbon Stock</span>
              <Zap className="w-3.5 h-3.5 text-amber-600" />
            </div>
            <div className="text-lg font-black text-slate-900 mt-1 font-mono">
              {dynamicSocTonnage} T/Ha
            </div>
            <div className="text-[10px] text-amber-600 font-bold mt-0.5">Walkley-Black Calibrated</div>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
              <span>MRV Status</span>
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            </div>
            <div className="text-lg font-black text-slate-900 mt-1 font-mono text-emerald-600">
              ATECC608A
            </div>
            <div className="text-[10px] text-slate-500 font-bold mt-0.5">ECDSA P-256 Signed</div>
          </div>
        </div>
      </div>

      {/* 2. Visual Mode Selector Bar: 3D Video Walkthrough vs WebGL Digital Twin vs Ultra-HD Schematics */}
      <div className="bg-white rounded-3xl p-3 sm:p-4 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          <button
            onClick={() => setActiveMainView('video')}
            className={`px-4 py-2.5 rounded-2xl font-mono text-xs font-bold flex items-center gap-2.5 transition-all shrink-0 ${
              activeMainView === 'video'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-200 ring-2 ring-emerald-500/20'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Film className="w-4 h-4" />
            <span>{t.tabVideoTour}</span>
            <span className="px-1.5 py-0.5 rounded-full bg-emerald-800 text-[9px] text-emerald-100 uppercase tracking-wider font-sans font-extrabold">
              Video
            </span>
          </button>

          <button
            onClick={() => setActiveMainView('webgl')}
            className={`px-4 py-2.5 rounded-2xl font-mono text-xs font-bold flex items-center gap-2.5 transition-all shrink-0 ${
              activeMainView === 'webgl'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-200 ring-2 ring-emerald-500/20'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Boxes className="w-4 h-4" />
            <span>{t.tab3DWebGL}</span>
          </button>

          <button
            onClick={() => setActiveMainView('schematic')}
            className={`px-4 py-2.5 rounded-2xl font-mono text-xs font-bold flex items-center gap-2.5 transition-all shrink-0 ${
              activeMainView === 'schematic'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-200 ring-2 ring-emerald-500/20'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>{t.tabSchematic}</span>
          </button>
        </div>

        {/* View Status / Active Chapter Info */}
        <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
          {activeMainView === 'video' && (
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
              <span className="font-bold text-slate-800">
                {videoChapters[activeChapterIndex]?.title}
              </span>
              <span>•</span>
              <span className="text-emerald-600 font-bold">
                {formatTime(videoCurrentTime)} / {formatTime(videoDuration)}
              </span>
            </div>
          )}
          {activeMainView === 'webgl' && (
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-slate-800 font-bold">Interactive WebGL Canvas Active (Drag to Rotate)</span>
            </div>
          )}
          {activeMainView === 'schematic' && (
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-slate-800 font-bold">Click Hotspot Radar Beacons to Inspect Strata</span>
            </div>
          )}
        </div>
      </div>

      {/* 3. Main 3D Canvas & Interactive Telemetry Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left 8 Cols: Display Stage (Video / WebGL / Schematic) */}
        <div className="lg:col-span-8 flex flex-col gap-6">

          {/* MODE 1: 3D CINEMATIC VIDEO TOUR */}
          {activeMainView === 'video' && (
            <div className="bg-slate-950 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col relative group">
              
              {/* Top Video Header Ribbon */}
              <div className="bg-slate-900/90 backdrop-blur-md px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 z-20">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                  <span className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
                    <Film className="w-3.5 h-3.5 text-emerald-400" />
                    <span>3D SUB-SOIL FLYTHROUGH VIDEO</span>
                  </span>
                  <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                    HD H.264
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Telemetry HUD Toggle */}
                  <button
                    onClick={() => setShowVideoHUD(!showVideoHUD)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border transition-colors ${
                      showVideoHUD
                        ? 'bg-emerald-950/80 border-emerald-700 text-emerald-300'
                        : 'bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                    title="Toggle HUD Telemetry Overlay"
                  >
                    HUD {showVideoHUD ? 'ON' : 'OFF'}
                  </button>

                  {/* Closed Caption CC Toggle */}
                  <button
                    onClick={() => setShowVideoCC(!showVideoCC)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border transition-colors ${
                      showVideoCC
                        ? 'bg-cyan-950/80 border-cyan-700 text-cyan-300'
                        : 'bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                    title="Toggle Subtitles / Closed Captions"
                  >
                    <Subtitles className="w-3 h-3 inline mr-1" />
                    CC {showVideoCC ? 'ON' : 'OFF'}
                  </button>

                  {/* Download Video Button */}
                  <a
                    href="/videos/subsoil_3d_tour.mp4"
                    download="CarbonSense_3D_SubSoil_Model_Tour.mp4"
                    className="p-1.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                    title="Export / Download 3D Tour MP4 Video"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Video Viewport Area with Overlays */}
              <div
                ref={videoContainerRef}
                className="w-full h-[400px] sm:h-[480px] lg:h-[520px] bg-black relative flex items-center justify-center overflow-hidden cursor-pointer"
                onClick={togglePlayVideo}
              >
                <video
                  ref={videoRef}
                  src={instantVideoSrc}
                  poster={instantPosterSrc}
                  preload="auto"
                  autoPlay={isActive}
                  loop={isLooping}
                  muted={isVideoMuted}
                  playsInline
                  onLoadedData={() => {
                    if (isActive && activeMainView === 'video' && isVideoPlaying && videoRef.current?.paused) {
                      videoRef.current.play().catch(() => {});
                    }
                  }}
                  onTimeUpdate={handleVideoTimeUpdate}
                  onPlay={() => setIsVideoPlaying(true)}
                  onPause={() => setIsVideoPlaying(false)}
                  className="w-full h-full object-cover"
                />

                {/* Center Play/Pause button on hover or when paused */}
                {!isVideoPlaying && (
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center z-10 transition-all pointer-events-none">
                    <div className="w-16 h-16 rounded-full bg-emerald-600/90 text-white flex items-center justify-center shadow-2xl ring-4 ring-emerald-400/40 animate-pulse">
                      <Play className="w-8 h-8 ml-1" />
                    </div>
                  </div>
                )}

                {/* HUD Telemetry Overlay */}
                {showVideoHUD && (
                  <div className="absolute inset-0 pointer-events-none p-4 flex flex-col justify-between z-10 font-mono text-[11px] text-slate-300">
                    {/* Top HUD Row */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 bg-slate-900/85 backdrop-blur-md px-3 py-1 rounded-lg border border-slate-800">
                        <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                        <span className="text-rose-400 font-bold tracking-wider">● REC [3D SUB-SOIL FLYTHROUGH]</span>
                        <span className="text-slate-500">|</span>
                        <span className="text-slate-300">{formatTime(videoCurrentTime)}:24</span>
                      </div>

                      <div className="bg-slate-900/85 backdrop-blur-md px-3 py-1 rounded-lg border border-slate-800 hidden sm:flex items-center gap-2">
                        <span className="text-emerald-400 font-bold">GPS:</span>
                        <span>11.0168° N, 76.9558° E</span>
                        <span className="text-slate-500">•</span>
                        <span className="text-slate-400">TNAU Sector 4</span>
                      </div>
                    </div>

                    {/* Center Crosshairs / Drone HUD target box */}
                    <div className="flex items-center justify-center">
                      <div className="w-48 h-32 border border-emerald-500/20 rounded-xl relative flex items-center justify-center">
                        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-emerald-400" />
                        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-emerald-400" />
                        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-emerald-400" />
                        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-emerald-400" />
                        <div className="text-[10px] text-emerald-400/80 font-mono tracking-widest uppercase">
                          SCANNING HORIZON
                        </div>
                      </div>
                    </div>

                    {/* Bottom HUD Metrics Row */}
                    <div className="flex items-center justify-between">
                      <div className="bg-slate-900/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-800 flex items-center gap-3">
                        <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                          <span>Eh:</span>
                          <span>+{dynamicRedoxMV} mV</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-cyan-400 font-bold">
                          <span>VWC:</span>
                          <span>{simulatedMoisture.toFixed(1)}%</span>
                        </div>
                        <div className="hidden sm:flex items-center gap-1.5 text-amber-400 font-bold">
                          <span>SOC:</span>
                          <span>{dynamicSocTonnage} T/Ha</span>
                        </div>
                      </div>

                      <div className="bg-slate-900/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-800 hidden sm:flex items-center gap-2 text-slate-400">
                        <Radio className="w-3 h-3 text-cyan-400" />
                        <span>LoRaWAN IN865 • SF7 • RSSI -78dBm</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Synchronized Subtitles Closed Captions Banner */}
                {showVideoCC && (
                  <div className="absolute bottom-4 left-4 right-4 z-20 pointer-events-none flex justify-center">
                    <div className="bg-slate-950/90 backdrop-blur-md border border-slate-700/80 text-white px-4 py-2 rounded-2xl max-w-2xl text-center shadow-2xl space-y-0.5 animate-fadeIn">
                      <div className="text-xs sm:text-sm font-medium text-emerald-300">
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

              {/* Custom Progress Scrubber Bar */}
              <div className="bg-slate-900 px-4 pt-3 pb-1 border-t border-slate-800 space-y-1">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">{formatTime(videoCurrentTime)}</span>
                    <span>/</span>
                    <span>{formatTime(videoDuration)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-slate-500">
                    <span>Active Chapter:</span>
                    <span className="text-emerald-300 font-bold">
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

              {/* Video Playback Controls Ribbon */}
              <div className="bg-slate-950 px-4 py-3 border-t border-slate-900 flex flex-wrap items-center justify-between gap-3">
                {/* Left controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={togglePlayVideo}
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
                    onClick={() => setIsVideoMuted(!isVideoMuted)}
                    className={`p-2 rounded-xl border transition-colors ${
                      isVideoMuted
                        ? 'bg-slate-800 border-slate-700 text-slate-400'
                        : 'bg-emerald-950 border-emerald-700 text-emerald-300'
                    }`}
                    title={isVideoMuted ? 'Unmute Audio' : 'Mute Audio'}
                  >
                    {isVideoMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  </button>

                  <button
                    onClick={cyclePlaybackRate}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono font-bold transition-colors"
                    title="Playback Speed"
                  >
                    {playbackRate}x
                  </button>
                </div>

                {/* Right controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsLooping(!isLooping)}
                    className={`px-2.5 py-1.5 rounded-xl border text-xs font-mono font-bold transition-colors ${
                      isLooping
                        ? 'bg-emerald-950 border-emerald-700 text-emerald-300'
                        : 'bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                    title="Loop Video"
                  >
                    Loop {isLooping ? 'ON' : 'OFF'}
                  </button>

                  <button
                    onClick={toggleFullscreen}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                    title="Toggle Fullscreen"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Interactive Chapter Quick-Jump Buttons */}
              <div className="bg-slate-900/60 p-3 border-t border-slate-800/80">
                <div className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-wider mb-2 flex items-center justify-between">
                  <span>Video Chapters & Depth Navigation:</span>
                  <span className="text-emerald-400">Click to Fly to Horizon</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {videoChapters.map((ch, idx) => {
                    const isActive = activeChapterIndex === idx;
                    return (
                      <button
                        key={ch.id}
                        onClick={() => handleSeekChapter(ch.time, ch.componentId)}
                        className={`p-2 rounded-xl text-left font-mono transition-all border flex flex-col justify-between ${
                          isActive
                            ? 'bg-emerald-950/70 border-emerald-500 text-white shadow-sm ring-1 ring-emerald-500/30'
                            : 'bg-slate-900/50 hover:bg-slate-800/80 border-slate-800 text-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[10px]">
                          <span>{ch.icon} Ch 0{idx + 1}</span>
                          <span className={isActive ? 'text-emerald-400 font-bold' : 'text-slate-500'}>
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

          {/* MODE 2: ULTRA-HD 3D SCHEMATIC WITH HOTSPOT RADAR BEACONS */}
          {activeMainView === 'schematic' && (
            <div className="bg-slate-950 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col relative group">
              
              {/* Top Schematic Ribbon */}
              <div className="bg-slate-900/90 backdrop-blur-md px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 z-10">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                    Ultra-HD 3D Geological & Telemetry Schematics
                  </span>
                </div>
                <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">
                  Click Hotspot Pin to Inspect Subsystem
                </span>
              </div>

              {/* High Resolution Image with Interactive Hotspot Radar Beacons */}
              <div className="w-full h-[520px] sm:h-[600px] relative bg-black flex items-center justify-center overflow-hidden select-none">
                <img
                  src={instantPosterSrc}
                  alt="3D Sub-Soil Digital Twin Schematic"
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  className="w-full h-full object-contain"
                />

                {/* Hotspot 1: Surface Solar Node */}
                <button
                  onClick={() => setSelectedComponentId('surface-solar-node')}
                  style={{ top: '16%', left: '50%' }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group/pin z-20 cursor-pointer focus:outline-none"
                >
                  <span className="relative flex h-7 w-7 items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-white shadow-lg" />
                  </span>
                  <div className="opacity-0 group-hover/pin:opacity-100 transition-opacity absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-900/95 backdrop-blur-md text-white text-[11px] font-mono py-1 px-2.5 rounded-xl border border-slate-700 whitespace-nowrap shadow-xl pointer-events-none">
                    ☀️ Surface IP67 Telemetry Station
                  </div>
                </button>

                {/* Hotspot 2: LoRa Antenna */}
                <button
                  onClick={() => setSelectedComponentId('lora-antenna')}
                  style={{ top: '10%', left: '63%' }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group/pin z-20 cursor-pointer focus:outline-none"
                >
                  <span className="relative flex h-7 w-7 items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-cyan-500 border-2 border-white shadow-lg" />
                  </span>
                  <div className="opacity-0 group-hover/pin:opacity-100 transition-opacity absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-900/95 backdrop-blur-md text-white text-[11px] font-mono py-1 px-2.5 rounded-xl border border-slate-700 whitespace-nowrap shadow-xl pointer-events-none">
                    📡 LoRaWAN IN865 Antenna (15km Mesh)
                  </div>
                </button>

                {/* Hotspot 3: Horizon A Topsoil */}
                <button
                  onClick={() => setSelectedComponentId('horizon-topsoil')}
                  style={{ top: '38%', left: '28%' }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group/pin z-20 cursor-pointer focus:outline-none"
                >
                  <span className="relative flex h-7 w-7 items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-amber-500 border-2 border-white shadow-lg" />
                  </span>
                  <div className="opacity-0 group-hover/pin:opacity-100 transition-opacity absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-900/95 backdrop-blur-md text-white text-[11px] font-mono py-1 px-2.5 rounded-xl border border-slate-700 whitespace-nowrap shadow-xl pointer-events-none">
                    🌱 Horizon A: Active Topsoil (0 - 15cm)
                  </div>
                </button>

                {/* Hotspot 4: Platinum Redox Electrode */}
                <button
                  onClick={() => setSelectedComponentId('probe-electrode')}
                  style={{ top: '50%', left: '50%' }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group/pin z-20 cursor-pointer focus:outline-none"
                >
                  <span className="relative flex h-8 w-8 items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-5 w-5 bg-emerald-500 border-2 border-white shadow-lg ring-2 ring-emerald-300" />
                  </span>
                  <div className="opacity-0 group-hover/pin:opacity-100 transition-opacity absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-900/95 backdrop-blur-md text-white text-[11px] font-mono py-1 px-2.5 rounded-xl border border-emerald-500 whitespace-nowrap shadow-xl pointer-events-none">
                    ⚡ Platinum Bio-Redox (Eh) Ring: +{dynamicRedoxMV} mV
                  </div>
                </button>

                {/* Hotspot 5: TDR Moisture Waveguide */}
                <button
                  onClick={() => setSelectedComponentId('tdr-waveguide')}
                  style={{ top: '62%', left: '58%' }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group/pin z-20 cursor-pointer focus:outline-none"
                >
                  <span className="relative flex h-7 w-7 items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-blue-500 border-2 border-white shadow-lg" />
                  </span>
                  <div className="opacity-0 group-hover/pin:opacity-100 transition-opacity absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-900/95 backdrop-blur-md text-white text-[11px] font-mono py-1 px-2.5 rounded-xl border border-slate-700 whitespace-nowrap shadow-xl pointer-events-none">
                    🌊 TDR Moisture Waveguide: {simulatedMoisture.toFixed(1)}% VWC
                  </div>
                </button>

                {/* Hotspot 6: Horizon C Deep Sink */}
                <button
                  onClick={() => setSelectedComponentId('horizon-deep-sink')}
                  style={{ top: '78%', left: '35%' }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group/pin z-20 cursor-pointer focus:outline-none"
                >
                  <span className="relative flex h-7 w-7 items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-600 opacity-75" />
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-amber-700 border-2 border-white shadow-lg" />
                  </span>
                  <div className="opacity-0 group-hover/pin:opacity-100 transition-opacity absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-900/95 backdrop-blur-md text-white text-[11px] font-mono py-1 px-2.5 rounded-xl border border-slate-700 whitespace-nowrap shadow-xl pointer-events-none">
                    💎 Horizon C: Permanent Mineral Carbon Sink (30 - 60cm)
                  </div>
                </button>
              </div>

              {/* Bottom Schematic Info Bar */}
              <div className="bg-slate-900 p-4 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-300">
                <div className="flex items-center gap-3">
                  <span className="text-emerald-400 font-bold">Selected Horizon / Gadget:</span>
                  <span className="text-white font-bold">{currentSelected.name}</span>
                </div>
                <span className="text-slate-400 hidden sm:inline">Depth: {currentSelected.depthCm}</span>
              </div>

            </div>
          )}

          {/* MODE 3: INTERACTIVE 3D WEBGL MODEL (Always mounted in DOM to preserve Three.js WebGL context) */}
          <div className={`${activeMainView === 'webgl' ? 'flex flex-col' : 'hidden'} bg-slate-950 rounded-3xl border border-slate-800 shadow-xl overflow-hidden relative group`}>
            
            {/* Top 3D Control Ribbon */}
            <div className="bg-slate-900/90 backdrop-blur-md px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 z-10">
              
              {/* Viewport Presets */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11px] font-mono text-slate-400 mr-1 flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Presets:</span>
                </span>

                <button
                  onClick={() => handleSelectPresetView('isometric')}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors"
                >
                  Isometric
                </button>
                <button
                  onClick={() => handleSelectPresetView('cutaway')}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors"
                >
                  Cutaway
                </button>
                <button
                  onClick={() => handleSelectPresetView('probe')}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-800 text-emerald-400 hover:bg-slate-700 transition-colors"
                >
                  Redox Probe
                </button>
                <button
                  onClick={() => handleSelectPresetView('node')}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-800 text-blue-400 hover:bg-slate-700 transition-colors"
                >
                  ESP32 Node
                </button>
                <button
                  onClick={() => handleSelectPresetView('deepsink')}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-800 text-amber-400 hover:bg-slate-700 transition-colors"
                >
                  60cm Deep Sink
                </button>
              </div>

              {/* Quick Display Toggles */}
              <div className="flex items-center gap-2">
                {/* Day / Night Toggle */}
                <button
                  onClick={() => setIsNightMode(!isNightMode)}
                  title={isNightMode ? 'Switch to Day Light' : 'Switch to Night Sci-Fi Glow'}
                  className={`p-1.5 rounded-lg border text-xs transition-colors ${
                    isNightMode
                      ? 'bg-indigo-950 border-indigo-700 text-indigo-300'
                      : 'bg-amber-100 border-amber-300 text-amber-800'
                  }`}
                >
                  {isNightMode ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                </button>

                {/* Auto Rotate Toggle */}
                <button
                  onClick={() => setIsAutoRotating(!isAutoRotating)}
                  title={isAutoRotating ? 'Pause Rotation' : 'Enable Auto-Rotation'}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-colors ${
                    isAutoRotating
                      ? 'bg-emerald-950/80 border-emerald-700 text-emerald-300'
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                >
                  ⟳ {isAutoRotating ? 'Auto On' : 'Paused'}
                </button>
              </div>
            </div>

            {/* 3D Canvas Mounting Area */}
            <div
              ref={mountRef}
              className="w-full h-[520px] sm:h-[600px] cursor-grab active:cursor-grabbing relative"
            />

            {/* Overlay Floating Legend / HUD Guide */}
            <div className="absolute top-16 left-4 bg-slate-900/80 backdrop-blur-md p-3 rounded-2xl border border-slate-800 text-slate-200 text-xs font-mono space-y-1.5 pointer-events-none hidden sm:block">
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                Stratification Horizon
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#854d0e]" />
                <span>Horizon A: 0 - 15cm (Topsoil)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#a16207]" />
                <span>Horizon B: 15 - 30cm (Rhizosphere)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#713f12]" />
                <span>Horizon C: 30 - 60cm (Deep Sink)</span>
              </div>
              <div className="flex items-center gap-2 pt-1 border-t border-slate-800 text-emerald-400 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Platinum Electrode: +{dynamicRedoxMV} mV</span>
              </div>
            </div>

            {/* Bottom Interactive Sliders Bar */}
            <div className="bg-slate-900/90 backdrop-blur-md p-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 z-10">
              
              {/* Strata Explode Slider */}
              <div className="w-full sm:w-1/2 space-y-1">
                <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                  <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                    <Sliders className="w-3.5 h-3.5" />
                    <span>{language === 'TA' ? 'அடுக்குகளைப் பிரி (Explode Strata)' : 'Explode Strata Cutaway'}:</span>
                  </span>
                  <span>{Math.round(explodeRatio * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={explodeRatio}
                  onChange={(e) => setExplodeRatio(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                />
              </div>

              {/* Moisture Simulator Slider */}
              <div className="w-full sm:w-1/2 space-y-1">
                <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                  <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                    <Droplets className="w-3.5 h-3.5" />
                    <span>{language === 'TA' ? 'மண் ஈரப்பதம் (VWC %)' : 'Simulate Soil Moisture'}:</span>
                  </span>
                  <span>{simulatedMoisture.toFixed(1)}%</span>
                </div>
                <input
                  type="range"
                  min="12"
                  max="48"
                  step="0.5"
                  value={simulatedMoisture}
                  onChange={(e) => setSimulatedMoisture(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                />
              </div>

            </div>

            {/* Render Mode Selectors (Realistic / Hologram / Thermal) */}
            <div className="bg-slate-950 px-4 py-2.5 border-t border-slate-900 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <span className="text-slate-500">Render Style:</span>
                <button
                  onClick={() => setDisplayMode('realistic')}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    displayMode === 'realistic'
                      ? 'bg-emerald-600 text-white font-bold'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Realistic Geological
                </button>
                <button
                  onClick={() => setDisplayMode('hologram')}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    displayMode === 'hologram'
                      ? 'bg-cyan-600 text-white font-bold'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Hologram Wireframe
                </button>
                <button
                  onClick={() => setDisplayMode('thermal')}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    displayMode === 'thermal'
                      ? 'bg-amber-600 text-white font-bold'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Redox / Thermal Heatmap
                </button>
              </div>

              <div className="flex items-center gap-3">
                <label className="flex items-center gap-1.5 cursor-pointer text-[11px] text-slate-300">
                  <input
                    type="checkbox"
                    checked={showElectronFlow}
                    onChange={(e) => setShowElectronFlow(e.target.checked)}
                    className="accent-emerald-500"
                  />
                  <span>e⁻ Electron Flux</span>
                </label>

                <label className="flex items-center gap-1.5 cursor-pointer text-[11px] text-slate-300">
                  <input
                    type="checkbox"
                    checked={showRadioWaves}
                    onChange={(e) => setShowRadioWaves(e.target.checked)}
                    className="accent-cyan-500"
                  />
                  <span>LoRa Waves</span>
                </label>
              </div>
            </div>

          </div>

        </div>

        {/* Right 4 Cols: Component Inspection & Scientific Telemetry Inspector */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Component Selection Pills */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-emerald-600" />
                <span>{language === 'TA' ? 'சென்சார் பாகங்களைத் தேர்ந்தெடு' : 'Select Component to Inspect'}</span>
              </h2>
              <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-mono">
                {inspectionItems.length} Subsystems
              </span>
            </div>

            <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
              {inspectionItems.map((item) => {
                const isSelected = item.id === selectedComponentId;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectComponent(item)}
                    className={`w-full text-left p-2.5 rounded-xl text-xs font-mono flex items-center justify-between transition-all border ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-bold shadow-sm'
                        : 'bg-slate-50/50 hover:bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="truncate">{item.name}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 shrink-0 ml-1 font-bold">
                      {item.depthCm}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Component Deep Dive Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-mono text-emerald-600 uppercase font-bold tracking-wider">
                  {currentSelected.category}
                </span>
                <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                  {currentSelected.name}
                </h3>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono text-slate-400">Depth / Horizon</span>
                <div className="text-xs font-mono font-bold text-slate-800">
                  {currentSelected.depthCm}
                </div>
              </div>
            </div>

            {/* Live Reading Callout */}
            <div className="p-3.5 rounded-2xl bg-slate-900 text-white flex items-center justify-between font-mono">
              <span className="text-xs text-slate-400">Real-Time Metric:</span>
              <span className="text-base font-black text-emerald-400">
                {currentSelected.liveValue}
              </span>
            </div>

            {/* Description */}
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">
                Biochemical Operation:
              </span>
              <p className="text-xs text-slate-600 leading-relaxed">
                {currentSelected.description}
              </p>
            </div>

            {/* Scientific Principle */}
            <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs space-y-1">
              <div className="flex items-center gap-1.5 text-emerald-800 font-bold font-mono text-[11px]">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>Underlying Science:</span>
              </div>
              <p className="text-[11px] text-emerald-950 font-mono leading-relaxed">
                {currentSelected.sciencePrinciple}
              </p>
            </div>

            {/* Hardware Specification */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <div className="flex items-center gap-1.5 text-slate-800 font-bold font-mono text-[11px]">
                <Cpu className="w-3.5 h-3.5 text-slate-600" />
                <span>Hardware Specifications:</span>
              </div>
              <p className="text-[11px] text-slate-600 font-mono leading-relaxed">
                {currentSelected.techSpec}
              </p>
            </div>
          </div>

          {/* Navigation to Other Modules */}
          <div className="p-5 rounded-3xl bg-slate-900 text-white border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold uppercase">
              <CheckCircle2 className="w-4 h-4" />
              <span>Full System Verification</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {language === 'TA'
                ? 'வாக்லி-பிளாக் ಲ್ಯಾಬ್ அளவீடுகள் மற்றும் எட்ஜ் ஏஐ என்ஜின் மூலம் கணக்கிடப்பட்ட அனைத்துத் தரவுகளும் இந்த 3டி மாதிரியில் ஒன்றிணைகின்றன.'
                : 'All laboratory Walkley-Black calibration points and edge ML inferences converge directly into this continuous 3D digital twin.'}
            </p>

            {onNavigateToSlide && (
              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={() => onNavigateToSlide(7)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-bold transition-colors text-center"
                >
                  ← Slide 07: Walkley-Black
                </button>
                <button
                  onClick={() => onNavigateToSlide(5)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-mono font-bold transition-colors text-center"
                >
                  Slide 05: Carbon Report →
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

      {/* 3. Deep Architectural Explanatory Cards (Anti-AI Slop, Production Ready) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="max-w-2xl space-y-1">
          <div className="text-xs font-mono text-emerald-600 font-bold uppercase tracking-wider">
            Sub-Soil Physics & MRV Integrity
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            {language === 'TA'
              ? 'மண்ணின் ஆழத்தில் கார்பன் எவ்வாறு அளவிடப்படுகிறது?'
              : 'How Bio-Electrochemical Sub-Soil Sensing Works in 3D'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2.5 hover:border-emerald-300 transition-all">
            <div className="flex items-center gap-2 font-extrabold text-slate-900 text-sm">
              <span className="p-1.5 bg-emerald-100 text-emerald-700 rounded-lg">⚡</span>
              <span>1. Extracellular Electron Transport</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Soil microbes (e.g. <em>Geobacter</em> and mycorrhizal fungal networks) donate electrons across conductive pili during organic matter decomposition. Our platinum ring sensor captures this continuous bio-galvanic current.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2.5 hover:border-cyan-300 transition-all">
            <div className="flex items-center gap-2 font-extrabold text-slate-900 text-sm">
              <span className="p-1.5 bg-cyan-100 text-cyan-700 rounded-lg">🌊</span>
              <span>2. Multi-Depth Permittivity & Redox</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              By combining high-frequency TDR dielectric moisture waveguides with redox Eh, temperature, and bulk density, the ESP32 calculates precise carbon density (T/Ha) without requiring destructive core extraction.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2.5 hover:border-blue-300 transition-all">
            <div className="flex items-center gap-2 font-extrabold text-slate-900 text-sm">
              <span className="p-1.5 bg-blue-100 text-blue-700 rounded-lg">🛡️</span>
              <span>3. ATECC608A Cryptographic Signing</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every data point collected by the 3D sub-soil probe is signed at the hardware layer with ECDSA P-256 keys inside an ATECC608A secure chip, guaranteeing tamper-proof carbon accounting for international auditors.
            </p>
          </div>

        </div>
      </div>

      {/* Slide Navigation Footnote Ribbon */}
      {onNavigateToSlide && (
        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
          <button
            onClick={() => onNavigateToSlide(3)}
            className="px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous: 03 Satellite Remote Sensing 3D Video</span>
          </button>

          <button
            onClick={() => onNavigateToSlide(5)}
            className="px-5 py-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors"
          >
            <span>Next Slide: 05 Carbon Report</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
};
