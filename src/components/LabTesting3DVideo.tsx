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
  FlaskConical,
  TestTube2,
  AlertTriangle,
  Clock,
  DollarSign,
  TrendingDown,
  Skull,
  FileSpreadsheet,
  Scan,
  Camera,
  Boxes,
  Microscope,
  Trash2,
  Copy,
  Check,
  ZoomIn,
  X,
  Split,
  Scale,
  Beaker,
  Flame,
  BookOpen,
  ArrowUpRight,
  Calculator,
} from 'lucide-react';
import { LanguageCode, TRANSLATIONS } from '../i18n/translations';
import { speakWithProperPronunciation, stopSpeech as stopSpeechUtil } from '../utils/speechUtils';
import { LAB_BOTTLENECKS_NARRATION } from '../i18n/voiceNarrations';
import { getInstantMediaUrl, useInstantMediaUrl } from '../utils/mediaPreloader';

// Authentic Walkley-Black (WB) Laboratory Testing Method Photographs
import wbSoilPrepUrl from '../assets/images/wb_soil_prep_1790764202435.jpg';
import wbAcidDigestionUrl from '../assets/images/wb_acid_digestion_1790764172895.jpg';
import wbColorSequenceUrl from '../assets/images/wb_color_sequence_1790764187341.jpg';
import wbTitrationBuretteUrl from '../assets/images/wb_titration_burette_1790764153182.jpg';

// Generated 3D render assets for Soil Lab Testing Method
import soilLabIsometricUrl from '../assets/images/soil_lab_isometric_1790763693954.jpg';
import soilLabPhotorealUrl from '../assets/images/soil_lab_photoreal_1790763715142.jpg';

export interface WbStageInfo {
  stageNumber: number;
  title: string;
  phaseName: string;
  badgeText: string;
  badgeColor: string;
  imageUrl: string;
  summary: string;
  reagents: string[];
  equipment: string[];
  temperature: string;
  duration: string;
  chemicalPrinciple: string;
  reactionEquation?: string;
  colorObservation: string;
  hazardNote: string;
  hotspots: {
    id: string;
    label: string;
    description: string;
    x: string;
    y: string;
    color: string;
  }[];
}

export const WB_STAGES_DATA: WbStageInfo[] = [
  {
    stageNumber: 1,
    title: 'Stage 01: Soil Sampling, 0.2mm Sieving & Precision Weighing',
    phaseName: 'Sample Preparation & Aggregate Sizing',
    badgeText: 'ISO 11465 / ASTM D2216',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    imageUrl: wbSoilPrepUrl,
    summary:
      'Sub-soil core samples are gently air-dried, disaggregated in an agate mortar without fracturing mineral quartz grains, passed through a 0.2 mm (80-mesh) brass sieve, and exactly 1.0000 g is weighed into a dry 500 mL Erlenmeyer flask.',
    reagents: ['Air-dried sub-soil sample (0-30 cm & 30-60 cm horizons)', 'Desiccant (Silica gel)'],
    equipment: [
      'Agate mortar & pestle',
      '0.2 mm (80-mesh) brass analytical soil sieve',
      '4-decimal analytical balance (±0.0001 g)',
      '500 mL borosilicate Erlenmeyer conical flask',
    ],
    temperature: 'Ambient Laboratory (25°C)',
    duration: '25 – 40 min',
    chemicalPrinciple:
      'Sieving to <0.2 mm ensures uniform particulate contact and prevents occlusion of organic carbon within uncrushed soil aggregates, maximizing exposed functional groups for chemical wet oxidation.',
    reactionEquation: 'Soil Aggregates + Agate Mechanical Shearing → Pulverized Soil (<0.2 mm Homogenized Fraction)',
    colorObservation: 'Dark brown soil core transforms into fine, uniform chocolate-brown powder.',
    hazardNote: 'Airborne silica / fine particulate dust; operator requires an N95 particulate mask.',
    hotspots: [
      {
        id: 's1_mortar',
        label: 'Agate Mortar & Pestle',
        description: 'Pure agate construction avoids metallic trace contamination during aggregate disaggregation.',
        x: '24%',
        y: '56%',
        color: 'border-amber-400 bg-amber-500',
      },
      {
        id: 's1_sieve',
        label: '0.2 mm Brass Analytical Sieve',
        description: 'Standard 80-mesh ASTM sieve isolates fine reactive earth, eliminating large mineral pebbles.',
        x: '48%',
        y: '46%',
        color: 'border-cyan-400 bg-cyan-500',
      },
      {
        id: 's1_balance',
        label: '4-Decimal Analytical Balance',
        description: 'Electro-magnetic force restoration scale measures exactly 1.0000 g ±0.0001 g for accurate stoichiometry.',
        x: '76%',
        y: '60%',
        color: 'border-emerald-400 bg-emerald-500',
      },
    ],
  },
  {
    stageNumber: 2,
    title: 'Stage 02: Exothermic Digestion with K₂Cr₂O₇ + H₂SO₄',
    phaseName: 'Chromic Acid Wet Oxidation',
    badgeText: 'Walkley & Black (1934) Protocol',
    badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    imageUrl: wbAcidDigestionUrl,
    summary:
      '10.0 mL of 1.000 N Potassium Dichromate (K₂Cr₂O₇) is pipetted into the soil, followed by rapid addition of 20.0 mL concentrated H₂SO₄. Spontaneous heat of dilution raises temperature to ~120°C, digesting active soil organic carbon into CO₂.',
    reagents: [
      '1.000 N Potassium Dichromate (K₂Cr₂O₇, 49.04 g/L)',
      'Concentrated Sulfuric Acid (H₂SO₄ 96-98%, sp. gr. 1.84)',
    ],
    equipment: [
      '10.0 mL Class-A volumetric bulb pipette',
      '25.0 mL automatic acid bottle-top dispenser',
      'Ceramic / asbestos insulated heat pad',
      'Certified Class-II chemical fume hood',
    ],
    temperature: '120°C – 130°C (Spontaneous Exothermic Spike)',
    duration: '30 min standing in dark / fume hood',
    chemicalPrinciple:
      'Hexavalent chromium (Cr₂O₇²⁻) in concentrated sulfuric acid acts as a powerful oxidizer, converting easily oxidizable organic carbon into CO₂ gas while being reduced to trivalent chromium (Cr³⁺).',
    reactionEquation: '2 Cr₂O₇²⁻ + 3 C° + 16 H⁺ ──(ΔH Exothermic ~120°C)──> 4 Cr³⁺ + 3 CO₂↑ + 8 H₂O',
    colorObservation:
      'Vivid reddish-orange potassium dichromate reacts with dark soil, releasing heat fumes and turning deep olive-brown.',
    hazardNote:
      'Severe hazard: Highly corrosive concentrated boiling acid and carcinogenic hexavalent chromium (Cr⁶⁺). Requires full chemical face shield, acid apron, and heavy neoprene gloves.',
    hotspots: [
      {
        id: 's2_dichromate',
        label: '1N K₂Cr₂O₇ Oxidant Pipette',
        description: 'Exact 10.0 mL volumetric aliquot provides stoichiometric hexavalent chromium equivalent to 30 mg Carbon.',
        x: '28%',
        y: '42%',
        color: 'border-rose-400 bg-rose-500',
      },
      {
        id: 's2_flask',
        label: '500 mL Digestion Flask',
        description: 'Exothermic heat of dilution spikes to 125°C inside borosilicate glass, driving oxidation without external burner.',
        x: '52%',
        y: '62%',
        color: 'border-amber-400 bg-amber-500',
      },
      {
        id: 's2_hood',
        label: 'Fume Hood Acid Atmosphere',
        description: 'Dense acidic fumes and hexavalent chromium vapors must be evacuated through scrubber ducts.',
        x: '78%',
        y: '35%',
        color: 'border-purple-400 bg-purple-500',
      },
    ],
  },
  {
    stageNumber: 3,
    title: 'Stage 03: Dilution, Phosphoric Acid & Diphenylamine Indicator',
    phaseName: 'Reaction Quenching & Complexation',
    badgeText: 'Colorimetric Complexation',
    badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    imageUrl: wbColorSequenceUrl,
    summary:
      'Digestion is quenched with 200 mL distilled water. 10.0 mL Orthophosphoric Acid (H₃PO₄) is added to complex interfering ferric (Fe³⁺) ions. 1.0 mL Diphenylamine indicator is added, producing an intense inky violet-blue chromogen.',
    reagents: [
      '200 mL Distilled / Deionized Water',
      '10.0 mL 85% Orthophosphoric Acid (H₃PO₄) or 0.2 g NaF',
      '1.0 mL 0.5% Diphenylamine Indicator (in conc. H₂SO₄)',
    ],
    equipment: [
      '250 mL graduated cylinder',
      '10 mL graduated pipette',
      'Magnetic stir plate & PTFE stir bar',
    ],
    temperature: 'Cooled to Room Temperature (25°C)',
    duration: '3 – 5 min',
    chemicalPrinciple:
      'Orthophosphoric acid complexes Fe³⁺ ions into colorless [Fe(PO₄)₂]³⁻ complexes. Without H₃PO₄, Fe³⁺ would prematurely oxidize diphenylamine before the true titration endpoint. Diphenylamine oxidizes into diphenylbenzidine violet in the presence of excess dichromate.',
    reactionEquation: 'Fe³⁺ + 2 HPO₄²⁻ → [Fe(PO₄)₂]³⁻ + 2 H⁺  |  Diphenylamine ──(Oxidized by residual Cr₂O₇²⁻)──> Diphenylbenzidine Violet',
    colorObservation:
      'Dark brownish digested mixture quenches, turns cloudy olive, then flashes to deep inky violet-blue upon indicator addition.',
    hazardNote:
      'Thermal shock hazard when pouring 200 mL cold water into hot 120°C acid. Must be poured slowly down the inner flask wall.',
    hotspots: [
      {
        id: 's3_orange',
        label: 'Flask 1: Initial Orange K₂Cr₂O₇',
        description: 'Unreacted baseline dichromate with blank or low-carbon soil matrix.',
        x: '18%',
        y: '65%',
        color: 'border-amber-400 bg-amber-500',
      },
      {
        id: 's3_brown',
        label: 'Flask 2: Digested Olive-Brown',
        description: 'Post-digestion state after 30 minutes exothermic oxidation.',
        x: '38%',
        y: '65%',
        color: 'border-yellow-400 bg-yellow-500',
      },
      {
        id: 's3_violet',
        label: 'Flask 3: Inky Diphenylamine Violet',
        description: 'Indicator activated by residual dichromate, ready for FAS burette titration.',
        x: '58%',
        y: '65%',
        color: 'border-purple-400 bg-purple-500',
      },
      {
        id: 's3_green',
        label: 'Flask 5: Brilliant Emerald Green Endpoint',
        description: 'Final equivalence point revealing Cr³⁺ ions after complete dichromate reduction.',
        x: '86%',
        y: '65%',
        color: 'border-emerald-400 bg-emerald-500',
      },
    ],
  },
  {
    stageNumber: 4,
    title: 'Stage 04: FAS Burette Titration & Emerald Green Endpoint',
    phaseName: 'Redox Titration & Equivalence Endpoint',
    badgeText: 'Ground-Truth Benchmark',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    imageUrl: wbTitrationBuretteUrl,
    summary:
      'The violet solution is titrated dropwise against standardized 0.50 N Ferrous Ammonium Sulfate (FAS / Mohr\'s salt). The dark violet solution lightens to murky blue-purple, until a single half-drop triggers a sharp, irreversible transition to brilliant emerald green.',
    reagents: [
      'Standardized 0.500 N Ferrous Ammonium Sulfate [Fe(NH₄)₂(SO₄)₂·6H₂O]',
      'Blank determination mixture (without soil sample)',
    ],
    equipment: [
      '50.0 mL Class-A glass burette with PTFE stopcock (0.05 mL graduations)',
      'White porcelain titration base plate',
      'Variable speed magnetic stirrer',
      'Digital titration readout',
    ],
    temperature: 'Ambient Laboratory (20°C – 25°C)',
    duration: '8 – 15 min per sample',
    chemicalPrinciple:
      'Fe²⁺ ions reduce residual dichromate: Cr₂O₇²⁻ + 6 Fe²⁺ + 14 H⁺ → 2 Cr³⁺ + 6 Fe³⁺ + 7 H₂O. At stoichiometric equivalence, the first trace excess of Fe²⁺ reduces diphenylbenzidine violet back to colorless diphenylbenzidine, instantly exposing the brilliant emerald green color of Cr³⁺.',
    reactionEquation: '% SOC = [ (V_blank - V_sample) × N_FAS × 0.003 × 100 / W_soil ] × 1.33 (Recovery Factor)',
    colorObservation:
      'Deep inky violet-blue → Murky dull purple → Sudden irreversible jump to crystal radiant emerald green.',
    hazardNote:
      'Toxic liquid effluent contains hexavalent and trivalent chromium heavy metal waste; requires dedicated hazardous neutralization drum.',
    hotspots: [
      {
        id: 's4_burette',
        label: 'Precision Glass Burette',
        description: 'Class-A 50 mL graduated burette with Teflon stopcock ensures micro-liter FAS dispensing accuracy.',
        x: '46%',
        y: '22%',
        color: 'border-cyan-400 bg-cyan-500',
      },
      {
        id: 's4_flask',
        label: 'Emerald Green Endpoint Flask',
        description: 'Instantaneous shift to luminous green marks complete reduction of all residual hexavalent chromium.',
        x: '50%',
        y: '68%',
        color: 'border-emerald-400 bg-emerald-500',
      },
      {
        id: 's4_stirrer',
        label: 'Magnetic Stir Plate',
        description: 'Continuous smooth vortex avoids localized concentration gradients during dropwise titration.',
        x: '50%',
        y: '85%',
        color: 'border-amber-400 bg-amber-500',
      },
      {
        id: 's4_reagent',
        label: 'Standardized FAS Titrant',
        description: 'Mohr\'s salt solution daily standardized against 0.1 N potassium dichromate baseline.',
        x: '75%',
        y: '55%',
        color: 'border-purple-400 bg-purple-500',
      },
    ],
  },
];

const OPTION_1_PROMPT = `Isometric 3D render of a high-tech agricultural soil analysis lab setup. Features a glass soil core sampling cylinder displaying layered earth and roots, a sleek digital analytical balance scale, glass beaker with chemical reagent solution, and a precise digital soil spectrometer. Clean minimalist industrial design, matte clay and frosted glass materials, subtle metallic accents, soft studio lighting, high key, neutral light grey background, octane render, 8k resolution --ar 16:9 --v 6.0`;

const OPTION_2_PROMPT = `3D studio render of traditional soil organic carbon (SOC) laboratory testing equipment. An open glass core cylinder holding structured soil layers, flanked by micro-pipettes, precision soil centrifuge tubes, and a digital chemical testing unit. Scientific research aesthetic, realistic glass refraction, high detail textures, ambient occlusion, volumetric lighting, photorealistic, cinematic lighting, isolated asset --no blur, noise`;

interface LabTesting3DVideoProps {
  language: LanguageCode;
  onNavigateToSlide?: (page: number) => void;
  liveVoltageMV?: number;
  liveMoisturePercent?: number;
  currentSocTonnage?: number;
  isActive?: boolean;
}

export interface LabHotspot {
  id: string;
  name: string;
  category: string;
  stageOrParam: string;
  liveMetric: string;
  description: string;
  scientificPrinciple: string;
  technicalSpecs: string;
  color: string;
}

export const LabTesting3DVideo: React.FC<LabTesting3DVideoProps> = ({
  language,
  onNavigateToSlide,
  liveVoltageMV = 342.8,
  liveMoisturePercent = 28.4,
  currentSocTonnage = 42.5,
  isActive = true,
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.EN;

  // Subscribe to preloaded instant Blob URLs for lab photos & 3D assets
  const instantIsoUrl = useInstantMediaUrl(soilLabIsometricUrl);
  const instantPhotoUrl = useInstantMediaUrl(soilLabPhotorealUrl);
  const instantSubsoilRenderUrl = useInstantMediaUrl('/images/subsoil_3d_render.jpg');

  // Stop speech when navigating away from this persistent slide
  useEffect(() => {
    if (!isActive) {
      stopSpeechUtil();
      setIsReadingAudio(false);
    }
  }, [isActive]);

  // View Mode: 'wb_images' (Default: authentic Walkley-Black photos), 3D Video Tour, Interactive 3D WebGL, 3D Model Asset Studio, or Reference Schematics
  const [activeMainView, setActiveMainView] = useState<'wb_images' | 'video' | 'webgl' | 'renders' | 'schematic'>('wb_images');

  // Walkley-Black Lab Method State
  const [activeWbStage, setActiveWbStage] = useState<number>(4); // Default to Stage 4 (Titration & Emerald Green Endpoint)
  const [wbViewMode, setWbViewMode] = useState<'stage' | 'gallery'>('stage');
  const [activeWbPinId, setActiveWbPinId] = useState<string | null>(null);

  // Walkley-Black Interactive Ground-Truth Calculator inside Slide 8
  const [wbCalcBlank, setWbCalcBlank] = useState<number>(20.0);
  const [wbCalcSample, setWbCalcSample] = useState<number>(14.2);
  const [wbCalcNormality, setWbCalcNormality] = useState<number>(0.50);
  const [wbCalcWeight, setWbCalcWeight] = useState<number>(1.00);

  // 3D Model Assets Studio State
  const [selectedAssetOption, setSelectedAssetOption] = useState<'option1' | 'option2' | 'compare'>('option1');
  const [copiedPrompt, setCopiedPrompt] = useState<string | null>(null);
  const [zoomedImage, setZoomedImage] = useState<{ src: string; title: string; subtitle: string; prompt: string } | null>(null);
  const [activePinId, setActivePinId] = useState<string | null>(null);

  const handleCopyPrompt = (text: string, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedPrompt(id);
      setTimeout(() => setCopiedPrompt(null), 2500);
    });
  };

  // Video Player & Simulation State
  const canvasTourRef = useRef<HTMLCanvasElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(true);
  const [videoProgress, setVideoProgress] = useState<number>(0);
  const [videoCurrentTime, setVideoCurrentTime] = useState<number>(0);
  const videoDuration = 20; // 20-second simulated laboratory process video
  const [isVideoMuted, setIsVideoMuted] = useState<boolean>(true);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [showVideoCC, setShowVideoCC] = useState<boolean>(true);
  const [showVideoHUD, setShowVideoHUD] = useState<boolean>(true);
  const [isLooping, setIsLooping] = useState<boolean>(true);
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);
  const [isReadingAudio, setIsReadingAudio] = useState<boolean>(false);

  // Time Formatter
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Video Chapters for Lab Testing
  const videoChapters = useMemo(() => [
    {
      id: 'lab-ch1',
      time: 0,
      endTime: 5,
      title: t.labChapter1Title || 'Destructive Core Extraction & Sample Bags (S-0147 to S-0426)',
      badge: '0:00 - 0:05',
      icon: '⛏️',
      hotspotId: 'core-extraction',
      subtitleEN: 'Destructive soil auger extraction: 500g-1kg cores drilled across the root zone, damaging living rhizosphere and packed into bags S-0147 to S-0426.',
      subtitleTA: 'மண் மாதிரி எடுத்தல்: வேர் பகுதியை சேதப்படுத்தி 500 கிராம் முதல் 1 கிலோ வரை மண் வெட்டி எடுக்கப்பட்டு பைகளில் (S-0147 முதல் S-0426) அடைக்கப்படுகிறது.',
    },
    {
      id: 'lab-ch2',
      time: 5,
      endTime: 10,
      title: t.labChapter2Title || 'Drying Oven at 105°C & Microbial Destruction',
      badge: '0:05 - 0:10',
      icon: '🔥',
      hotspotId: 'drying-oven',
      subtitleEN: '24-hour drying chamber at 105°C evaporates all soil moisture and combusts volatile organic fractions, killing 100% of living microbial networks.',
      subtitleTA: '105°C உலர்த்தும் அடுப்பில் 24 மணி நேரம் வைக்கப்பட்டு ஈரப்பதம் அகற்றப்பட்டு நுண்ணுயிர் சமூகம் முழுமையாக அழிக்கப்படுகிறது.',
    },
    {
      id: 'lab-ch3',
      time: 10,
      endTime: 15,
      title: t.labChapter3Title || 'Walkley-Black Chemical Titration Station',
      badge: '0:10 - 0:15',
      icon: '🧪',
      hotspotId: 'titration-bench',
      subtitleEN: 'Toxic digestion: K2Cr2O7 + conc. H2SO4 generates exothermic 120°C reaction. Titration with FeSO4 turns dark violet diphenylamine to green endpoint, producing toxic Cr6+ waste.',
      subtitleTA: 'பொட்டாசியம் டைக்ரோமேட் மற்றும் சல்பியூரிக் அமிலம் மூலம் செரிமானம்: FeSO4 கொண்டு டைட்ரேஷன் செய்யப்பட்டு நச்சுத்தன்மை வாய்ந்த Cr6+ கழிவு உருவாகிறது.',
    },
    {
      id: 'lab-ch4',
      time: 15,
      endTime: 20,
      title: t.labChapter4Title || 'Procedural Bottlenecks, 35-Day Delays & High Costs',
      badge: '0:15 - 0:20',
      icon: '⏳',
      hotspotId: 'bottlenecks',
      subtitleEN: '20-35 day turnaround delay, ₹3,500/sample recurring cost, 35% intermediary certification commission, and high field micro-heterogeneity error.',
      subtitleTA: '20-35 நாட்கள் தாமதம், ஒரு மாதிரிக்கு ₹3,500 செலவு, 35% இடைத்தரகர் கமிஷன் மற்றும் ஆய்வக முடிவுகளில் ஏற்படும் பிழைகள் விவசாயிகளை பாதிக்கின்றன.',
    },
  ], [t]);

  // Lab Hotspots for Interactive Inspection
  const labHotspots: LabHotspot[] = useMemo(() => [
    {
      id: 'core-extraction',
      name: 'Destructive Core Extraction & Sample Bags',
      category: 'Field Sampling Hardware',
      stageOrParam: 'Stage 1: Core Drilling',
      liveMetric: '500g - 1,200g Core per Hole',
      description: 'Hand or hydraulic augers extract 0-60cm deep soil cores. This physically destroys localized root architecture, severs fungal mycorrhizae, and prevents repeated sampling at identical coordinates.',
      scientificPrinciple: 'Destructive Volumetric Core Sampling (Coring Diameter: 50mm, Depth: 0-60cm)',
      technicalSpecs: 'Steel coring tube, non-repeatable borehole disturbance, requires 20-50 cores/ha.',
      color: '#f59e0b',
    },
    {
      id: 'drying-oven',
      name: 'Forced-Air Convection Drying Oven (105°C)',
      category: 'Thermal Pre-Treatment',
      stageOrParam: 'Stage 2: Desiccation',
      liveMetric: '105.0°C ± 1.5°C (24h Run)',
      description: 'Soil samples are baked at 105°C for 24 hours to determine gravimetric moisture content. The extreme heat combusts labile volatile organic fractions and permanently eradicates beneficial soil bacteria.',
      scientificPrinciple: 'ISO 11465 / ASTM D2216 Gravimetric Soil Moisture Determination',
      technicalSpecs: 'Stainless steel chamber, digital PID controller, 2.5 kW heating coils, destroys microbial DNA.',
      color: '#ef4444',
    },
    {
      id: 'sieve-grinder',
      name: '2mm Brass Soil Sieve & Mortar Pestle',
      category: 'Mechanical Pulverization',
      stageOrParam: 'Stage 3: Sieving',
      liveMetric: 'Mesh Size: 2.0 mm (Tyler 10)',
      description: 'Dried soil aggregates are mechanically crushed with porcelain mortar and pestle and passed through a 2mm brass mesh, artificially eliminating macro-aggregate organic carbon protection.',
      scientificPrinciple: 'Aggregate Disruption & Coarse Fragment Fractionation (<2mm Fraction)',
      technicalSpecs: 'Woven phosphor-bronze wire mesh, stainless steel rim, leads to sample homogenization bias.',
      color: '#8b5cf6',
    },
    {
      id: 'titration-bench',
      name: 'Walkley-Black Wet Oxidation Titration Bench',
      category: 'Wet Chemistry Apparatus',
      stageOrParam: 'Stage 4: Acid Titration',
      liveMetric: '0.5N FeSO4 + K2Cr2O7 + H2SO4',
      description: 'Potassium dichromate and concentrated sulfuric acid digest soil carbon. Titration with ferrous ammonium sulfate using diphenylamine indicator transitions from blue/violet to emerald green endpoint.',
      scientificPrinciple: 'Walkley & Black (1934): 2Cr2O7(2-) + 3C + 16H+ -> 4Cr(3+) + 3CO2 + 8H2O',
      technicalSpecs: '50mL precision Class-A glass burette, magnetic stirrer, generates toxic hexavalent chromium waste.',
      color: '#10b981',
    },
    {
      id: 'bottlenecks',
      name: 'Operational Bottlenecks & Commission Toll',
      category: 'Economic & Temporal Audit',
      stageOrParam: 'Stage 5: Final Certification',
      liveMetric: '35 Days Latency | 35% Broker Cut',
      description: 'Centralized chemical testing creates huge logistical bottlenecks: 20-35 day delays, ₹1,500-₹3,500 recurring cost per sample, and 30-35% commission extracted by intermediaries.',
      scientificPrinciple: 'High Latency & Intermediary Value Capture in Voluntary Carbon Markets',
      technicalSpecs: 'Postal shipping delays, manual paperwork, high barrier for smallholder farmers (<2 acres).',
      color: '#f43f5e',
    },
  ], []);

  const [selectedHotspotId, setSelectedHotspotId] = useState<string>('core-extraction');
  const currentSelectedHotspot = useMemo(() => {
    return labHotspots.find((h) => h.id === selectedHotspotId) || labHotspots[0];
  }, [selectedHotspotId, labHotspots]);

  // Handle Seek Chapter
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
  // ANIMATED 3D CINEMATIC LAB TESTING VIDEO SIMULATION (Canvas 60fps)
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

      // Background: High-tech Analytical Laboratory Ambient (Deep Slate with Neon accents)
      const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
      bgGrad.addColorStop(0, '#0a0f1d');
      bgGrad.addColorStop(0.5, '#0f172a');
      bgGrad.addColorStop(1, '#020617');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Perspective Grid Lines (Lab Workbench Surface)
      ctx.save();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.lineWidth = 1;
      const horizonY = h * 0.42;

      for (let x = -w * 0.5; x <= w * 1.5; x += 40) {
        ctx.beginPath();
        ctx.moveTo(w / 2, horizonY);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = horizonY; y <= h; y += 28) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      ctx.restore();

      // Stage Progression Logic based on tSec (0-20 seconds)
      // 0-5s: Stage 1 - Core Extraction & Sample Bags
      // 5-10s: Stage 2 - 105°C Drying Oven & Heat Desiccation
      // 10-15s: Stage 3 - Walkley-Black Acid Digestion & Color Titration
      // 15-20s: Stage 4 - 35-Day Delays & 35% Intermediary Fee Bottlenecks

      if (tSec < 5) {
        // ==========================================
        // STAGE 1: DESTRUCTIVE CORE EXTRACTION
        // ==========================================
        const prog = tSec / 5;
        const centerX = w * 0.5;
        const centerY = h * 0.55;

        // Soil Profile Block (Root Zone 0-60cm)
        ctx.save();
        const blockW = Math.min(w * 0.55, 360);
        const blockH = 180;
        const blockX = centerX - blockW / 2;
        const blockY = centerY - 50;

        // Soil strata gradient
        const soilGrad = ctx.createLinearGradient(0, blockY, 0, blockY + blockH);
        soilGrad.addColorStop(0, '#3f2512'); // Organic Topsoil
        soilGrad.addColorStop(0.35, '#5c3a21'); // Root Zone
        soilGrad.addColorStop(0.7, '#784d29'); // Sub-soil
        soilGrad.addColorStop(1, '#946638'); // Mineral clay

        ctx.fillStyle = soilGrad;
        ctx.beginPath();
        ctx.roundRect(blockX, blockY, blockW, blockH, 12);
        ctx.fill();
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Living Root Strands inside soil
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.7)';
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 7; i++) {
          const rootX = blockX + 40 + i * 40;
          ctx.beginPath();
          ctx.moveTo(rootX, blockY);
          ctx.bezierCurveTo(
            rootX + 15 * Math.sin(tSec + i),
            blockY + 40,
            rootX - 10 * Math.cos(tSec + i),
            blockY + 90,
            rootX + 5,
            blockY + 140
          );
          ctx.stroke();
        }

        // Metal Coring Auger Drilling down
        const augerDepth = Math.min(prog * 1.3, 1) * 130;
        const augerX = centerX;
        const augerY = blockY - 60 + augerDepth;

        // Drill Stem
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(augerX - 8, blockY - 100, 16, 70 + augerDepth);

        // Core Tube Cylinder
        const tubeGrad = ctx.createLinearGradient(augerX - 18, 0, augerX + 18, 0);
        tubeGrad.addColorStop(0, '#64748b');
        tubeGrad.addColorStop(0.5, '#cbd5e1');
        tubeGrad.addColorStop(1, '#475569');
        ctx.fillStyle = tubeGrad;
        ctx.fillRect(augerX - 16, augerY - 40, 32, 60);

        // Red Tearing indicator on roots (destruction)
        if (augerDepth > 30) {
          ctx.strokeStyle = 'rgba(239, 68, 68, 0.85)';
          ctx.lineWidth = 2;
          ctx.setLineDash([4, 4]);
          ctx.strokeRect(augerX - 25, blockY + 10, 50, augerDepth);
          ctx.setLineDash([]);

          ctx.fillStyle = '#ef4444';
          ctx.font = 'bold 11px monospace';
          ctx.fillText('ROOT RHIZOSPHERE SEVERED', augerX + 35, blockY + augerDepth * 0.6);
        }

        // Soil Sample Bags Placed on Lab Counter (S-0147, S-0258, S-0389, S-0426)
        const bags = [
          { label: 'S-0147', x: blockX - 70, y: blockY + 110, fill: '#d97706' },
          { label: 'S-0258', x: blockX - 35, y: blockY + 130, fill: '#b45309' },
          { label: 'S-0389', x: blockX + blockW + 25, y: blockY + 110, fill: '#d97706' },
          { label: 'S-0426', x: blockX + blockW + 60, y: blockY + 130, fill: '#92400e' },
        ];

        bags.forEach((bag) => {
          ctx.fillStyle = bag.fill;
          ctx.beginPath();
          ctx.roundRect(bag.x, bag.y - 35, 42, 45, 6);
          ctx.fill();
          ctx.strokeStyle = '#fef3c7';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Bag Label Tag
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(bag.x + 4, bag.y - 28, 34, 18);
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 8px monospace';
          ctx.fillText(bag.label, bag.x + 6, bag.y - 16);
          ctx.fillStyle = '#dc2626';
          ctx.font = '7px sans-serif';
          ctx.fillText('1.0 kg', bag.x + 8, bag.y + 2);
        });

        // Wastage Badge
        ctx.fillStyle = 'rgba(239, 68, 68, 0.9)';
        ctx.beginPath();
        ctx.roundRect(centerX - 130, blockY - 95, 260, 26, 8);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('⚠️ DESTRUCTIVE SAMPLE: 1,000g SOIL CORE EXTRACTED', centerX, blockY - 78);
        ctx.textAlign = 'left';

        ctx.restore();

      } else if (tSec < 10) {
        // ==========================================
        // STAGE 2: 105°C DRYING OVEN & HEAT DESICCATION
        // ==========================================
        const prog = (tSec - 5) / 5;
        const centerX = w * 0.5;
        const centerY = h * 0.52;

        ctx.save();
        const ovenW = Math.min(w * 0.65, 400);
        const ovenH = 260;
        const ovenX = centerX - ovenW / 2;
        const ovenY = centerY - ovenH / 2;

        // Oven Metal Enclosure
        const ovenGrad = ctx.createLinearGradient(ovenX, ovenY, ovenX + ovenW, ovenY + ovenH);
        ovenGrad.addColorStop(0, '#1e293b');
        ovenGrad.addColorStop(0.5, '#334155');
        ovenGrad.addColorStop(1, '#0f172a');
        ctx.fillStyle = ovenGrad;
        ctx.beginPath();
        ctx.roundRect(ovenX, ovenY, ovenW, ovenH, 16);
        ctx.fill();
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Oven Glass Door Viewport with Heat Shimmer
        const doorX = ovenX + 30;
        const doorY = ovenY + 30;
        const doorW = ovenW - 130;
        const doorH = ovenH - 60;

        ctx.fillStyle = 'rgba(249, 115, 22, 0.15)';
        ctx.beginPath();
        ctx.roundRect(doorX, doorY, doorW, doorH, 10);
        ctx.fill();
        ctx.strokeStyle = 'rgba(249, 115, 22, 0.8)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Heating Coils glowing orange inside
        ctx.strokeStyle = `rgba(239, 68, 68, ${0.6 + 0.3 * Math.sin(tSec * 6)})`;
        ctx.lineWidth = 3;
        for (let r = 0; r < 3; r++) {
          const coilY = doorY + 35 + r * 45;
          ctx.beginPath();
          ctx.moveTo(doorX + 20, coilY);
          for (let cx = doorX + 20; cx <= doorX + doorW - 20; cx += 15) {
            ctx.lineTo(cx + 7.5, coilY - 8);
            ctx.lineTo(cx + 15, coilY);
          }
          ctx.stroke();
        }

        // Soil Crucible Sample inside oven emitting moisture steam
        const crucibleX = doorX + doorW / 2;
        const crucibleY = doorY + doorH - 40;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(crucibleX, crucibleY, 28, 0, Math.PI);
        ctx.fill();
        ctx.fillStyle = '#78350f'; // Dry burnt soil
        ctx.fillRect(crucibleX - 22, crucibleY - 6, 44, 8);

        // Rising Steam / Moisture Evaporation Particles
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        for (let p = 0; p < 8; p++) {
          const steamY = crucibleY - 20 - ((tSec * 40 + p * 25) % 90);
          const steamX = crucibleX + Math.sin(tSec * 3 + p) * 18;
          ctx.beginPath();
          ctx.arc(steamX, steamY, 3 + (p % 3), 0, Math.PI * 2);
          ctx.fill();
        }

        // Right Control Panel: Digital LED Temperature Display
        const panelX = ovenX + ovenW - 85;
        ctx.fillStyle = '#020617';
        ctx.fillRect(panelX, ovenY + 30, 65, 80);
        ctx.strokeStyle = '#38bdf8';
        ctx.strokeRect(panelX, ovenY + 30, 65, 80);

        ctx.fillStyle = '#22c55e';
        ctx.font = 'bold 9px monospace';
        ctx.fillText('TEMP PV', panelX + 8, ovenY + 48);

        // Glowing 105.0°C LED
        ctx.fillStyle = '#f97316';
        ctx.font = 'bold 15px monospace';
        ctx.fillText('105.0°', panelX + 6, ovenY + 70);

        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 9px monospace';
        ctx.fillText('24:00h', panelX + 10, ovenY + 95);

        // Status Warnings below
        ctx.fillStyle = 'rgba(239, 68, 68, 0.9)';
        ctx.beginPath();
        ctx.roundRect(centerX - 170, ovenY + ovenH + 15, 340, 28, 8);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('🔥 105°C DESICCATION: 100% MICROBIOME KILLED • 24H DELAY', centerX, ovenY + ovenH + 33);
        ctx.textAlign = 'left';

        ctx.restore();

      } else if (tSec < 15) {
        // ==========================================
        // STAGE 3: WALKLEY-BLACK CHEMICAL TITRATION
        // ==========================================
        const prog = (tSec - 10) / 5;
        const centerX = w * 0.5;
        const centerY = h * 0.52;

        ctx.save();

        // Titration Stand (Iron rod and base)
        const standX = centerX - 60;
        const standY = centerY + 110;
        ctx.fillStyle = '#334155';
        ctx.fillRect(standX - 60, standY, 120, 14); // Cast iron base
        ctx.fillRect(standX - 4, standY - 240, 8, 240); // Vertical iron rod

        // Burette Clamp
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(standX, standY - 160, 45, 10);

        // Glass Burette (Filled with Greenish FeSO4 titrant)
        const buretteX = standX + 45;
        const buretteY = standY - 210;
        const buretteW = 14;
        const buretteH = 150;

        ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.fillRect(buretteX, buretteY, buretteW, buretteH);
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(buretteX, buretteY, buretteW, buretteH);

        // Liquid Level in Burette going down with time
        const liquidRemaining = Math.max(1 - prog * 0.85, 0.15) * (buretteH - 20);
        ctx.fillStyle = 'rgba(34, 197, 94, 0.65)'; // Green FeSO4
        ctx.fillRect(buretteX + 2, buretteY + buretteH - 10 - liquidRemaining, buretteW - 4, liquidRemaining);

        // Burette Graduation Marks
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = 1;
        for (let m = 0; m < buretteH - 20; m += 10) {
          ctx.beginPath();
          ctx.moveTo(buretteX + buretteW - 5, buretteY + 10 + m);
          ctx.lineTo(buretteX + buretteW, buretteY + 10 + m);
          ctx.stroke();
        }

        // Titration Droplets dripping into flask
        const dropY = buretteY + buretteH + ((tSec * 50) % 35);
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.arc(buretteX + buretteW / 2, dropY, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Erlenmeyer Flask below burette
        const flaskX = buretteX + buretteW / 2;
        const flaskBaseY = standY - 5;
        const flaskNeckY = standY - 50;

        ctx.beginPath();
        ctx.moveTo(flaskX - 10, flaskNeckY);
        ctx.lineTo(flaskX + 10, flaskNeckY);
        ctx.lineTo(flaskX + 35, flaskBaseY);
        ctx.lineTo(flaskX - 35, flaskBaseY);
        ctx.closePath();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.fill();
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Solution Color Transition inside Flask:
        // Starts Orange (Dichromate) -> Dark Violet (Diphenylamine) -> Dark Green (Endpoint)
        let solutionColor = '#ea580c'; // Bright Orange
        let stageLabel = 'K2Cr2O7 + H2SO4 (EXOTHERMIC 120°C)';
        if (prog > 0.4 && prog < 0.75) {
          solutionColor = '#6d28d9'; // Deep Violet
          stageLabel = 'DIPHENYLAMINE INDICATOR (DARK VIOLET)';
        } else if (prog >= 0.75) {
          solutionColor = '#065f46'; // Emerald Green Endpoint
          stageLabel = 'TITRATION COMPLETE: GREEN ENDPOINT (TOXIC Cr6+ RESIDUE)';
        }

        ctx.fillStyle = solutionColor;
        ctx.beginPath();
        ctx.moveTo(flaskX - 25, flaskBaseY - 30);
        ctx.lineTo(flaskX + 25, flaskBaseY - 30);
        ctx.lineTo(flaskX + 33, flaskBaseY - 2);
        ctx.lineTo(flaskX - 33, flaskBaseY - 2);
        ctx.closePath();
        ctx.fill();

        // Swirling bubbles in flask
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        for (let b = 0; b < 5; b++) {
          const bx = flaskX - 15 + ((b * 8 + tSec * 10) % 30);
          const by = flaskBaseY - 10 - ((tSec * 15 + b * 6) % 22);
          ctx.beginPath();
          ctx.arc(bx, by, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }

        // Reagent Bottles on Bench (K2Cr2O7, H2SO4)
        const bottles = [
          { name: 'K2Cr2O7', sub: 'Toxic Cr(VI)', color: '#f97316', x: centerX + 110, y: standY },
          { name: 'H2SO4', sub: 'Conc. 98%', color: '#eab308', x: centerX + 160, y: standY },
        ];

        bottles.forEach((b) => {
          ctx.fillStyle = '#334155';
          ctx.beginPath();
          ctx.roundRect(b.x - 18, b.y - 65, 36, 65, 6);
          ctx.fill();
          ctx.strokeStyle = b.color;
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(b.x - 14, b.y - 45, 28, 20);
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 8px monospace';
          ctx.fillText(b.name, b.x - 12, b.y - 32);

          // Skull hazard warning
          ctx.fillStyle = '#ef4444';
          ctx.font = 'bold 7px sans-serif';
          ctx.fillText('☣ TOXIC', b.x - 11, b.y - 12);
        });

        // Banner Status
        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        ctx.strokeStyle = solutionColor;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(centerX - 180, standY + 25, 360, 32, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(stageLabel, centerX, standY + 45);
        ctx.textAlign = 'left';

        ctx.restore();

      } else {
        // ==========================================
        // STAGE 4: 35-DAY DELAYS & 35% BROKER FEES
        // ==========================================
        const prog = (tSec - 15) / 5;
        const centerX = w * 0.5;
        const centerY = h * 0.5;

        ctx.save();
        const cardW = Math.min(w * 0.75, 480);
        const cardH = 260;
        const cardX = centerX - cardW / 2;
        const cardY = centerY - cardH / 2;

        // Container Box
        ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
        ctx.beginPath();
        ctx.roundRect(cardX, cardY, cardW, cardH, 16);
        ctx.fill();
        ctx.strokeStyle = '#f43f5e';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Header Title
        ctx.fillStyle = '#f43f5e';
        ctx.font = 'bold 14px monospace';
        ctx.fillText('CRITICAL PROCEDURAL & FINANCIAL BOTTLENECKS', cardX + 24, cardY + 34);

        // Column 1: Time Delay Calendar (Day 1 -> Day 35)
        const col1X = cardX + 24;
        const col1Y = cardY + 60;
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.roundRect(col1X, col1Y, 130, 160, 10);
        ctx.fill();
        ctx.strokeStyle = '#475569';
        ctx.stroke();

        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 11px monospace';
        ctx.fillText('TURNAROUND TIME', col1X + 10, col1Y + 24);

        const currentDay = Math.min(Math.floor(1 + prog * 34), 35);
        ctx.fillStyle = currentDay > 25 ? '#ef4444' : '#f59e0b';
        ctx.font = 'bold 36px monospace';
        ctx.fillText(`${currentDay}`, col1X + 25, col1Y + 75);

        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 12px monospace';
        ctx.fillText('DAYS DELAY', col1X + 20, col1Y + 105);

        ctx.fillStyle = '#fca5a5';
        ctx.font = '9px sans-serif';
        ctx.fillText('Sample Transport', col1X + 12, col1Y + 130);
        ctx.fillText('+ Lab Backlog', col1X + 12, col1Y + 144);

        // Column 2: Invoice & Fee Deductions
        const col2X = cardX + 170;
        const col2Y = cardY + 60;
        const col2W = cardW - 194;
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.roundRect(col2X, col2Y, col2W, 160, 10);
        ctx.fill();
        ctx.strokeStyle = '#475569';
        ctx.stroke();

        ctx.fillStyle = '#fbbf24';
        ctx.font = 'bold 12px monospace';
        ctx.fillText('FEE BURDEN & REVENUE LOSS', col2X + 15, col2Y + 25);

        // Cost Row 1: Direct Sample Fee
        ctx.fillStyle = '#ffffff';
        ctx.font = '11px monospace';
        ctx.fillText('1. Laboratory Testing Fee:', col2X + 15, col2Y + 52);
        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 11px monospace';
        ctx.fillText('₹3,500 / sample', col2X + col2W - 120, col2Y + 52);

        // Cost Row 2: 10 Hectare Audit (20 Cores)
        ctx.fillStyle = '#ffffff';
        ctx.font = '11px monospace';
        ctx.fillText('2. Farm Audit Total (20 cores):', col2X + 15, col2Y + 76);
        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 11px monospace';
        ctx.fillText('₹70,000 / audit', col2X + col2W - 120, col2Y + 76);

        // Cost Row 3: Intermediary Commission Cut
        ctx.fillStyle = '#ffffff';
        ctx.font = '11px monospace';
        ctx.fillText('3. Certifier Broker Cut:', col2X + 15, col2Y + 100);
        ctx.fillStyle = '#f43f5e';
        ctx.font = 'bold 12px monospace';
        ctx.fillText('35% COMMISSION', col2X + col2W - 125, col2Y + 100);

        // Cost Row 4: Sampling Repeatability
        ctx.fillStyle = '#ffffff';
        ctx.font = '11px monospace';
        ctx.fillText('4. Micro-Site Repeatability:', col2X + 15, col2Y + 124);
        ctx.fillStyle = '#f97316';
        ctx.font = 'bold 11px monospace';
        ctx.fillText('0% (Site Destroyed)', col2X + col2W - 145, col2Y + 124);

        // Net Result
        ctx.fillStyle = '#22c55e';
        ctx.font = 'bold 11px monospace';
        ctx.fillText('⚡ CarbonSense Fix: 90% Cost Cut • 24/7 Live IoT Sensor', col2X + 15, col2Y + 148);

        ctx.restore();
      }

    };

    animId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [activeMainView, isVideoPlaying, playbackRate, isLooping, videoCurrentTime, videoDuration, videoChapters, activeChapterIndex]);

  // ---------------------------------------------------------------------------
  // INTERACTIVE 3D WEBGL LAB SCENE (Three.js with OrbitControls)
  // ---------------------------------------------------------------------------
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);

  useEffect(() => {
    if (activeMainView !== 'webgl') return;
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight || 560;

    // 1. Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0f1d);
    scene.fog = new THREE.FogExp2(0x0a0f1d, 0.04);
    sceneRef.current = scene;

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 2.2, 4.5);
    cameraRef.current = camera;

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 4. Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.minDistance = 1.5;
    controls.maxDistance = 8;
    controls.target.set(0, 0.7, 0);
    controlsRef.current = controls;

    // 5. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 2.2);
    mainLight.position.set(3, 6, 4);
    mainLight.castShadow = true;
    scene.add(mainLight);

    const cyanRim = new THREE.PointLight(0x06b6d4, 3, 8);
    cyanRim.position.set(-3, 2, -2);
    scene.add(cyanRim);

    const amberOven = new THREE.PointLight(0xf97316, 4, 4);
    amberOven.position.set(-1.2, 1.2, -0.4);
    scene.add(amberOven);

    // 6. Workbench Table
    const tableGeom = new THREE.BoxGeometry(4.2, 0.12, 2.2);
    const tableMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.25,
      metalness: 0.4,
    });
    const table = new THREE.Mesh(tableGeom, tableMat);
    table.position.set(0, 0.6, 0);
    table.receiveShadow = true;
    scene.add(table);

    // Table legs
    const legGeom = new THREE.CylinderGeometry(0.05, 0.05, 0.6, 16);
    const legMat = new THREE.MeshStandardMaterial({ color: 0x0f172a });
    const legPositions = [
      [-1.9, 0.3, 0.9],
      [1.9, 0.3, 0.9],
      [-1.9, 0.3, -0.9],
      [1.9, 0.3, -0.9],
    ];
    legPositions.forEach(([lx, ly, lz]) => {
      const leg = new THREE.Mesh(legGeom, legMat);
      leg.position.set(lx, ly, lz);
      scene.add(leg);
    });

    // 7. Equipment 1: Soil Core Cylinder & Sample Bags
    const coreGroup = new THREE.Group();
    coreGroup.position.set(1.1, 0.66, 0.3);

    // Coring tube
    const coreGeom = new THREE.CylinderGeometry(0.1, 0.1, 0.7, 32);
    const coreMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.2 });
    const coreTube = new THREE.Mesh(coreGeom, coreMat);
    coreTube.rotation.z = Math.PI / 2;
    coreTube.position.set(0, 0.1, 0);
    coreGroup.add(coreTube);

    // Sample Bags
    for (let i = 0; i < 3; i++) {
      const bagGeom = new THREE.BoxGeometry(0.18, 0.22, 0.12);
      const bagMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.6 });
      const bag = new THREE.Mesh(bagGeom, bagMat);
      bag.position.set(-0.25 + i * 0.22, 0.11, 0.35);
      coreGroup.add(bag);
    }
    scene.add(coreGroup);

    // 8. Equipment 2: 105°C Convection Drying Oven
    const ovenGroup = new THREE.Group();
    ovenGroup.position.set(-1.2, 0.66, -0.2);

    const ovenOuterGeom = new THREE.BoxGeometry(0.85, 0.95, 0.75);
    const ovenOuterMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.3 });
    const ovenBody = new THREE.Mesh(ovenOuterGeom, ovenOuterMat);
    ovenBody.position.set(0, 0.48, 0);
    ovenGroup.add(ovenBody);

    // Glass Window
    const windowGeom = new THREE.PlaneGeometry(0.5, 0.6);
    const windowMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: 0.45,
      roughness: 0.1,
    });
    const ovenWindow = new THREE.Mesh(windowGeom, windowMat);
    ovenWindow.position.set(0, 0.48, 0.38);
    ovenGroup.add(ovenWindow);
    scene.add(ovenGroup);

    // 9. Equipment 3: Titration Stand & Flask
    const titrGroup = new THREE.Group();
    titrGroup.position.set(0, 0.66, 0);

    // Stand base
    const baseGeom = new THREE.BoxGeometry(0.4, 0.04, 0.3);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 });
    const base = new THREE.Mesh(baseGeom, baseMat);
    base.position.set(0, 0.02, 0);
    titrGroup.add(base);

    // Vertical Rod
    const rodGeom = new THREE.CylinderGeometry(0.015, 0.015, 0.9, 16);
    const rodMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.9 });
    const rod = new THREE.Mesh(rodGeom, rodMat);
    rod.position.set(-0.12, 0.45, -0.05);
    titrGroup.add(rod);

    // Burette Glass Tube
    const buretteGlassGeom = new THREE.CylinderGeometry(0.025, 0.025, 0.65, 16);
    const buretteGlassMat = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      transparent: true,
      opacity: 0.6,
      roughness: 0.1,
    });
    const buretteGlass = new THREE.Mesh(buretteGlassGeom, buretteGlassMat);
    buretteGlass.position.set(0.05, 0.55, 0);
    titrGroup.add(buretteGlass);

    // Erlenmeyer Flask
    const flaskConeGeom = new THREE.ConeGeometry(0.12, 0.22, 24);
    const flaskConeMat = new THREE.MeshStandardMaterial({
      color: 0x065f46,
      transparent: true,
      opacity: 0.7,
      roughness: 0.1,
    });
    const flask = new THREE.Mesh(flaskConeGeom, flaskConeMat);
    flask.position.set(0.05, 0.12, 0);
    titrGroup.add(flask);

    scene.add(titrGroup);

    // 10. Animation Loop
    let reqId: number;
    const animate = () => {
      reqId = requestAnimationFrame(animate);
      controls.update();

      // Pulsing oven heat
      amberOven.intensity = 3.5 + Math.sin(Date.now() * 0.005) * 1.5;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [activeMainView]);

  // Voice Narration across all 7 implemented languages
  const handleToggleAudioNarration = () => {
    if (isReadingAudio) {
      stopSpeechUtil();
      setIsReadingAudio(false);
      return;
    }

    const narrationText = LAB_BOTTLENECKS_NARRATION[language] || LAB_BOTTLENECKS_NARRATION.EN;

    setIsReadingAudio(true);
    speakWithProperPronunciation(narrationText, language, {
      onEnd: () => setIsReadingAudio(false),
      onError: () => setIsReadingAudio(false),
    });
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-8 animate-fadeIn">
      
      {/* Top Banner Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-rose-600/20 via-amber-600/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1.5">
                <FlaskConical className="w-3.5 h-3.5 animate-pulse" />
                <span>SLIDE 02 • LAB TESTING METHOD</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Traditional Chemical Soil Testing Lab
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-rose-500/20 text-rose-300 border border-rose-500/30">
                Procedural & Operational Limitations
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {t.labVideoTitle || 'Chemistry Soil Testing Lab - Key Procedural & Financial Limitations'}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {t.labVideoSubtitle || 'Detailed 3D analysis of destructive core extraction, 105°C drying ovens, 20-35 day delays, 35% intermediary cuts, and field vs. sample deviations.'}
            </p>
          </div>

          {/* Quick Audio Narration & Slide Navigation Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
            <button
              onClick={handleToggleAudioNarration}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-md ${
                isReadingAudio
                  ? 'bg-rose-600 text-white animate-pulse'
                  : 'bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white'
              }`}
            >
              {isReadingAudio ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{isReadingAudio ? 'Stop Voice Narration' : 'Narrate Lab Bottlenecks'}</span>
            </button>

            {onNavigateToSlide && (
              <button
                onClick={() => onNavigateToSlide(3)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 hover:text-emerald-300 font-mono font-bold text-xs uppercase tracking-wider transition-colors flex items-center gap-2 border border-slate-700"
                title="Jump to Next Slide: 03 Satellite Remote Sensing 3D Video"
              >
                <span>Next: 03 Satellite Video</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* View Switcher Ribbon: WB Images, Video, 3D WebGL, 3D Asset Studio, Reference Schematics */}
        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center flex-wrap gap-2 bg-slate-950/80 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setActiveMainView('wb_images')}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 ${
                activeMainView === 'wb_images'
                  ? 'bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white shadow-lg ring-2 ring-emerald-400/50'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900'
              }`}
            >
              <FlaskConical className="w-4 h-4 text-emerald-300" />
              <span>🧪 Walkley-Black (WB) Lab Testing Method (Real Lab Photos)</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-emerald-400/20 text-emerald-200 border border-emerald-400/30 font-mono font-bold">
                OFFICIAL WB PROTOCOL
              </span>
            </button>

            <button
              onClick={() => setActiveMainView('video')}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 ${
                activeMainView === 'video'
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Film className="w-4 h-4" />
              <span>3D Video Tour (Lab Bottlenecks)</span>
            </button>

            <button
              onClick={() => setActiveMainView('webgl')}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 ${
                activeMainView === 'webgl'
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Boxes className="w-4 h-4" />
              <span>Interactive 3D WebGL Workbench</span>
            </button>

            <button
              onClick={() => setActiveMainView('renders')}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 ${
                activeMainView === 'renders'
                  ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white shadow-md ring-2 ring-amber-400/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>3D Asset Studio (Option 1 & 2 Renders)</span>
            </button>

            <button
              onClick={() => setActiveMainView('schematic')}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 ${
                activeMainView === 'schematic'
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Scan className="w-4 h-4" />
              <span>In-Situ Sensor Schematic</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main View Area */}
      <div className="space-y-6">
        
        {/* ================================================================= */}
        {/* MODE 0: AUTHENTIC WALKLEY-BLACK (WB) LAB TESTING METHOD */}
        {/* ================================================================= */}
        {activeMainView === 'wb_images' && (
          <div className="bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl p-6 sm:p-8 space-y-8 animate-fadeIn">
            
            {/* Header: Title & Subtitle & View Style Toggle */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div className="space-y-1.5 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
                    <FlaskConical className="w-6 h-6 text-emerald-400" />
                    <span>Walkley-Black (WB) Chemical Soil Carbon Testing Method</span>
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold">
                    ISO 14235 & ICAR Ground-Truth
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  Authentic photographic documentation of the traditional potassium dichromate ($K_2Cr_2O_7$) wet oxidation & ferrous ammonium sulfate ($FAS$) titration protocol used to establish the Day-0 ground-truth baseline for our in-situ Edge AI sensors.
                </p>
              </div>

              {/* View Switcher: Interactive Step vs All Stages Gallery */}
              <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 self-start lg:self-auto">
                <button
                  onClick={() => setWbViewMode('stage')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 ${
                    wbViewMode === 'stage'
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Interactive Stage Deep-Dive</span>
                </button>

                <button
                  onClick={() => setWbViewMode('gallery')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 ${
                    wbViewMode === 'gallery'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Full 4-Stage Gallery</span>
                </button>
              </div>
            </div>

            {/* Stage Selector Pills (When in 'stage' mode) */}
            {wbViewMode === 'stage' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {WB_STAGES_DATA.map((stage) => {
                    const isSelected = activeWbStage === stage.stageNumber;
                    return (
                      <button
                        key={stage.stageNumber}
                        onClick={() => {
                          setActiveWbStage(stage.stageNumber);
                          setActiveWbPinId(null);
                        }}
                        className={`text-left p-3.5 rounded-2xl border transition-all flex flex-col justify-between gap-2.5 relative overflow-hidden group ${
                          isSelected
                            ? 'bg-slate-950 border-emerald-500/80 shadow-lg ring-2 ring-emerald-500/30'
                            : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-950 text-slate-400'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span
                            className={`text-[11px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
                              isSelected
                                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                : 'bg-slate-800 text-slate-400 border-slate-700'
                            }`}
                          >
                            Step 0{stage.stageNumber}
                          </span>
                          <span className="text-[10px] font-mono text-slate-500">{stage.duration}</span>
                        </div>

                        <div className="space-y-1">
                          <div className={`text-xs font-bold font-sans line-clamp-1 ${isSelected ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                            {stage.phaseName}
                          </div>
                          <div className="text-[11px] text-slate-400 line-clamp-1 font-mono">
                            {stage.temperature}
                          </div>
                        </div>

                        {isSelected && (
                          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-400" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* CURRENT SELECTED STAGE SHOWCASE */}
                {(() => {
                  const currentStage = WB_STAGES_DATA.find((s) => s.stageNumber === activeWbStage) || WB_STAGES_DATA[3];
                  return (
                    <div className="space-y-6 pt-2">
                      
                      {/* Hero Image Card with Interactive Hotspots */}
                      <div className="relative rounded-3xl overflow-hidden border border-slate-700/80 bg-slate-950 shadow-2xl group">
                        
                        {/* Top Overlay HUD Bar */}
                        <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
                          <div className="pointer-events-auto flex items-center gap-2 bg-slate-900/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-slate-700 text-white text-xs font-mono">
                            <span className="w-2 h-2 rounded-full bg-emerald-400" />
                            <span className="font-bold">{currentStage.title}</span>
                          </div>

                          <div className="pointer-events-auto flex items-center gap-2">
                            <div className="hidden md:flex items-center gap-2 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700 text-[11px] font-mono text-emerald-300">
                              <span>Temp: {currentStage.temperature}</span>
                              <span className="text-slate-600">|</span>
                              <span>Time: {currentStage.duration}</span>
                            </div>

                            <button
                              onClick={() =>
                                setZoomedImage({
                                  src: currentStage.imageUrl,
                                  title: currentStage.title,
                                  subtitle: currentStage.phaseName,
                                  prompt: currentStage.chemicalPrinciple,
                                })
                              }
                              className="px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 backdrop-blur-md border border-slate-700 text-white text-xs font-mono font-bold flex items-center gap-1.5 transition-colors shadow-lg cursor-pointer"
                              title="Click to Zoom Fullscreen High-Resolution"
                            >
                              <ZoomIn className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Inspect HD Photo</span>
                            </button>
                          </div>
                        </div>

                        {/* High-Resolution Photographic Viewport (all 4 stages pre-rendered for instant 0ms switch) */}
                        <div className="relative w-full aspect-[16/9] max-h-[580px] bg-slate-950 flex items-center justify-center overflow-hidden">
                          {WB_STAGES_DATA.map((stage) => {
                            const isCurrent = stage.stageNumber === currentStage.stageNumber;
                            const resolvedStageUrl = getInstantMediaUrl(stage.imageUrl);
                            return (
                              <img
                                key={stage.stageNumber}
                                src={resolvedStageUrl}
                                alt={stage.title}
                                loading="eager"
                                decoding="sync"
                                fetchPriority="high"
                                className={
                                  isCurrent
                                    ? 'w-full h-full object-contain cursor-zoom-in relative z-0'
                                    : 'w-full h-full object-contain absolute inset-0 opacity-0 pointer-events-none'
                                }
                                onClick={() =>
                                  setZoomedImage({
                                    src: resolvedStageUrl,
                                    title: currentStage.title,
                                    subtitle: currentStage.phaseName,
                                    prompt: currentStage.chemicalPrinciple,
                                  })
                                }
                              />
                            );
                          })}

                          {/* Overlaid Interactive Hotspots */}
                          {currentStage.hotspots.map((pin) => {
                            const isPinActive = activeWbPinId === pin.id;
                            return (
                              <button
                                key={pin.id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveWbPinId(isPinActive ? null : pin.id);
                                }}
                                style={{ left: pin.x, top: pin.y }}
                                className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 group/pin p-2 rounded-full transition-all cursor-pointer ${
                                  isPinActive
                                    ? 'bg-emerald-500 scale-125 ring-4 ring-emerald-400/60 shadow-xl'
                                    : 'bg-slate-900/90 hover:bg-emerald-500 border-2 border-emerald-400 text-emerald-300 hover:text-white shadow-lg'
                                }`}
                                title={pin.label}
                              >
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 block animate-ping" />
                                
                                <div className="hidden group-hover/pin:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 bg-slate-950 text-white text-[11px] p-2.5 rounded-xl border border-slate-700 shadow-2xl pointer-events-none font-mono">
                                  <strong className="text-emerald-400 block pb-0.5">{pin.label}</strong>
                                  <span className="text-slate-300 leading-snug">{pin.description}</span>
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        {/* Bottom Sub-strip: Legend & Instructions */}
                        <div className="bg-slate-950/90 backdrop-blur-md px-5 py-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-300">
                          <div className="flex items-center flex-wrap gap-4">
                            <span className="text-slate-400">Interactive Hotspots:</span>
                            {currentStage.hotspots.map((pin, i) => (
                              <button
                                key={pin.id}
                                onClick={() => setActiveWbPinId(activeWbPinId === pin.id ? null : pin.id)}
                                className={`text-xs flex items-center gap-1.5 transition-colors ${
                                  activeWbPinId === pin.id ? 'text-emerald-400 font-bold underline' : 'text-slate-300 hover:text-white'
                                }`}
                              >
                                <span className="text-emerald-400">●</span>
                                <span>{i + 1}. {pin.label}</span>
                              </button>
                            ))}
                          </div>
                          <span className="text-slate-500 text-[11px]">Click hotspots for details or click photo to zoom</span>
                        </div>
                      </div>

                      {/* Active Pin Detailed Callout (if clicked) */}
                      {activeWbPinId && (() => {
                        const selectedPin = currentStage.hotspots.find((p) => p.id === activeWbPinId);
                        if (!selectedPin) return null;
                        return (
                          <div className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-emerald-500/50 shadow-xl space-y-2 animate-fadeIn">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                                <Microscope className="w-4 h-4" />
                                <span>Apparatus & Chemical Component Breakdown</span>
                              </span>
                              <button
                                onClick={() => setActiveWbPinId(null)}
                                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                            <h4 className="text-sm sm:text-base font-bold text-white">{selectedPin.label}</h4>
                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                              {selectedPin.description}
                            </p>
                          </div>
                        );
                      })()}

                      {/* Scientific & Operational Specifications Grid */}
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        
                        {/* Column 1: Chemical Principle & Reaction Mechanism */}
                        <div className="lg:col-span-2 p-5 sm:p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                          <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                            <BookOpen className="w-4 h-4 text-emerald-400" />
                            <span>Stoichiometric Chemistry & Reaction Mechanism</span>
                          </div>

                          <div className="space-y-2">
                            <h4 className="text-sm font-bold text-white">{currentStage.phaseName}</h4>
                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                              {currentStage.chemicalPrinciple}
                            </p>
                          </div>

                          {currentStage.reactionEquation && (
                            <div className="space-y-1.5 pt-1">
                              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                                Chemical Reaction Equation:
                              </span>
                              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs sm:text-sm text-emerald-300 overflow-x-auto select-all">
                                {currentStage.reactionEquation}
                              </div>
                            </div>
                          )}

                          {/* Visual Color Observation */}
                          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-start gap-3">
                            <span className="text-lg">🎨</span>
                            <div className="space-y-0.5">
                              <span className="text-xs font-bold text-white font-mono">Colorimetric Chromatic Transition:</span>
                              <p className="text-xs text-slate-400 font-sans">{currentStage.colorObservation}</p>
                            </div>
                          </div>
                        </div>

                        {/* Column 2: Reagents, Apparatus & Hazard Warning */}
                        <div className="p-5 sm:p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 flex flex-col justify-between">
                          <div className="space-y-4">
                            <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
                              <Beaker className="w-4 h-4" />
                              <span>Reagents & Apparatus</span>
                            </div>

                            <div className="space-y-2">
                              <span className="text-[11px] font-mono text-slate-400 block">Chemical Reagents:</span>
                              <ul className="space-y-1">
                                {currentStage.reagents.map((r, idx) => (
                                  <li key={idx} className="text-xs text-slate-300 flex items-start gap-2 font-mono">
                                    <span className="text-cyan-400 font-bold">•</span>
                                    <span>{r}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="space-y-2 pt-1 border-t border-slate-800">
                              <span className="text-[11px] font-mono text-slate-400 block">Analytical Equipment:</span>
                              <ul className="space-y-1">
                                {currentStage.equipment.map((e, idx) => (
                                  <li key={idx} className="text-xs text-slate-300 flex items-start gap-2 font-mono">
                                    <span className="text-amber-400 font-bold">•</span>
                                    <span>{e}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {/* Hazard Callout */}
                          <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-800/60 text-rose-200 text-xs space-y-1">
                            <div className="flex items-center gap-1.5 font-bold font-mono text-rose-300">
                              <AlertTriangle className="w-3.5 h-3.5" />
                              <span>Hazard & Environmental Impact:</span>
                            </div>
                            <p className="text-[11px] leading-relaxed text-rose-200/90 font-sans">
                              {currentStage.hazardNote}
                            </p>
                          </div>
                        </div>

                      </div>

                    </div>
                  );
                })()}

              </div>
            )}

            {/* FULL 4-STAGE GALLERY VIEW (When 'gallery' mode is active) */}
            {wbViewMode === 'gallery' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {WB_STAGES_DATA.map((stage) => (
                    <div
                      key={stage.stageNumber}
                      className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden flex flex-col justify-between hover:border-emerald-500/60 transition-all group shadow-xl"
                    >
                      <div className="space-y-3 p-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono font-bold text-emerald-400">
                            STEP 0{stage.stageNumber}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">{stage.duration}</span>
                        </div>

                        <div
                          onClick={() =>
                            setZoomedImage({
                              src: stage.imageUrl,
                              title: stage.title,
                              subtitle: stage.phaseName,
                              prompt: stage.chemicalPrinciple,
                            })
                          }
                          className="aspect-[16/9] rounded-xl overflow-hidden bg-black cursor-pointer border border-slate-800 hover:border-emerald-400/60 transition-all relative group/img"
                        >
                          <img
                            src={getInstantMediaUrl(stage.imageUrl)}
                            alt={stage.title}
                            loading="eager"
                            decoding="sync"
                            fetchPriority="high"
                            className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-2.5">
                            <span className="text-[11px] font-mono text-white flex items-center gap-1.5">
                              <ZoomIn className="w-3 h-3 text-emerald-400" />
                              <span>Click to Inspect HD</span>
                            </span>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <h4 className="text-xs font-bold text-white font-sans">{stage.phaseName}</h4>
                          <p className="text-[11px] text-slate-400 line-clamp-3 leading-relaxed font-sans">
                            {stage.summary}
                          </p>
                        </div>
                      </div>

                      <div className="p-4 pt-0">
                        <button
                          onClick={() => {
                            setActiveWbStage(stage.stageNumber);
                            setWbViewMode('stage');
                          }}
                          className="w-full py-2 rounded-xl bg-slate-900 hover:bg-emerald-600 text-slate-300 hover:text-white font-mono text-xs font-bold transition-colors flex items-center justify-center gap-2 border border-slate-800"
                        >
                          <span>Explore Step Deep-Dive</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ============================================================= */}
            {/* INTERACTIVE WALKLEY-BLACK SOC GROUND-TRUTH CALCULATOR */}
            {/* ============================================================= */}
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-950 border border-slate-800 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                    <Calculator className="w-4 h-4 text-emerald-400" />
                    <span>Walkley-Black Stoichiometric SOC Calculator</span>
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-white">
                    Simulate Lab Titration Readings & Derive Ground-Truth Soil Carbon
                  </h4>
                </div>
                <div className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800 self-start sm:self-auto">
                  Formula: % SOC = [ (B - S) × N × 0.003 × 100 / W ] × 1.33
                </div>
              </div>

              {/* Calculator Inputs & Output */}
              {(() => {
                const rawDiff = Math.max(0, wbCalcBlank - wbCalcSample);
                const socPct = ((rawDiff * wbCalcNormality * 0.003 * 100) / wbCalcWeight) * 1.33;
                const carbonStockTons = socPct * 1.30 * 30; // Bulk density 1.30, depth 30cm

                return (
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">
                    
                    {/* Input 1: Blank Titration (B) */}
                    <div className="space-y-2 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                      <label className="text-xs font-mono text-slate-400 flex items-center justify-between">
                        <span>Blank Volume (B):</span>
                        <span className="font-bold text-white">{wbCalcBlank.toFixed(1)} mL</span>
                      </label>
                      <input
                        type="range"
                        min="15.0"
                        max="25.0"
                        step="0.1"
                        value={wbCalcBlank}
                        onChange={(e) => setWbCalcBlank(parseFloat(e.target.value))}
                        className="w-full accent-emerald-500 cursor-pointer"
                      />
                      <span className="text-[10px] text-slate-500 block font-mono">FAS consumed without soil</span>
                    </div>

                    {/* Input 2: Sample Titration (S) */}
                    <div className="space-y-2 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                      <label className="text-xs font-mono text-slate-400 flex items-center justify-between">
                        <span>Sample Volume (S):</span>
                        <span className="font-bold text-white">{wbCalcSample.toFixed(1)} mL</span>
                      </label>
                      <input
                        type="range"
                        min="5.0"
                        max="24.0"
                        step="0.1"
                        value={wbCalcSample}
                        onChange={(e) => setWbCalcSample(parseFloat(e.target.value))}
                        className="w-full accent-emerald-500 cursor-pointer"
                      />
                      <span className="text-[10px] text-slate-500 block font-mono">FAS consumed with 1g soil</span>
                    </div>

                    {/* Input 3: FAS Normality (N) */}
                    <div className="space-y-2 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                      <label className="text-xs font-mono text-slate-400 flex items-center justify-between">
                        <span>FAS Normality (N):</span>
                        <span className="font-bold text-white">{wbCalcNormality.toFixed(2)} N</span>
                      </label>
                      <input
                        type="range"
                        min="0.20"
                        max="1.00"
                        step="0.05"
                        value={wbCalcNormality}
                        onChange={(e) => setWbCalcNormality(parseFloat(e.target.value))}
                        className="w-full accent-emerald-500 cursor-pointer"
                      />
                      <span className="text-[10px] text-slate-500 block font-mono">Daily standardized titrant</span>
                    </div>

                    {/* Calculated Output Card */}
                    <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950/80 to-slate-950 border border-emerald-500/60 space-y-2 text-center shadow-lg">
                      <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider block font-bold">
                        Ground-Truth Lab Result
                      </span>
                      <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-mono">
                        {socPct.toFixed(2)}%
                      </div>
                      <div className="text-xs font-mono text-emerald-300">
                        Soil Organic Carbon (% SOC)
                      </div>
                      <div className="text-[11px] font-mono text-slate-400 pt-1 border-t border-emerald-900/50">
                        Carbon Stock: <strong className="text-white">{carbonStockTons.toFixed(1)} Tonnes/Ha</strong> (0-30cm)
                      </div>
                    </div>

                  </div>
                );
              })()}

              <p className="text-xs text-slate-400 leading-relaxed font-sans pt-1">
                <strong>Why the 1.33 Recovery Factor?</strong> Standard Walkley-Black wet chemical oxidation oxidizes approximately 77% of total organic carbon in mineral soils without an external heating digestion block (active humus and microbial biomass). The empirical Walkley-Black factor of <code className="text-emerald-300 font-mono">1.33</code> converts active oxidizable carbon into Total Soil Organic Carbon (TOC).
              </p>
            </div>

            {/* ============================================================= */}
            {/* COMPARISON MATRIX: TRADITIONAL WB LAB VS CONTINUOUS IN-SITU EDGE AI */}
            {/* ============================================================= */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                <Scale className="w-4 h-4" />
                <span>Methodology Tradeoff Analysis: Laboratory Ground-Truth vs Continuous In-Situ Telemetry</span>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-800">
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead>
                    <tr className="bg-slate-950 border-b border-slate-800 text-slate-400">
                      <th className="p-3.5 font-bold">Evaluation Parameter</th>
                      <th className="p-3.5 font-bold text-rose-400">Traditional Walkley-Black Lab Method</th>
                      <th className="p-3.5 font-bold text-emerald-400">CarbonX In-Situ Edge AI (Platinum Redox + Moisture)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 bg-slate-950/60 text-slate-300">
                    <tr>
                      <td className="p-3.5 font-bold text-white">Turnaround Latency</td>
                      <td className="p-3.5 text-rose-300">14 – 21 Days (Sample collection, shipping, drying, titration)</td>
                      <td className="p-3.5 text-emerald-300 font-bold">Real-Time (60-second inferencing on ESP32-S3)</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-white">Recurring Cost per Point</td>
                      <td className="p-3.5 text-rose-300">₹1,800 – ₹3,500 per soil core laboratory sample</td>
                      <td className="p-3.5 text-emerald-300 font-bold">₹0 recurring (Autonomous solar + battery telemetry)</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-white">Hazardous Chemical Waste</td>
                      <td className="p-3.5 text-rose-300">High: Carcinogenic Hexavalent Chromium (Cr⁶⁺) + Boiling H₂SO₄</td>
                      <td className="p-3.5 text-emerald-300 font-bold">Zero Reagents: Passive electrochemical redox monitoring</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-white">Soil Horizon Disturbance</td>
                      <td className="p-3.5 text-rose-300">Destructive: Core excavation destroys rhizosphere taproots</td>
                      <td className="p-3.5 text-emerald-300 font-bold">Non-Invasive: Permanent probes integrate with root mycelium</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-white">Measurement Frequency</td>
                      <td className="p-3.5 text-rose-300">1 Discrete Snapshot per harvest season</td>
                      <td className="p-3.5 text-emerald-300 font-bold">24/7 Continuous Subterranean Dynamic Time-Series</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-white">Role in Overall Solution</td>
                      <td className="p-3.5 text-slate-300 font-semibold">Day-0 Initial Calibration Ground-Truth + Annual Auditor Spot-Check</td>
                      <td className="p-3.5 text-emerald-300 font-bold">Autonomous 24/7 Carbon Accounting & High-Frequency Credit Minting</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ================================================================= */}
        {/* MODE 1: 3D CINEMATIC VIDEO TOUR (LAB PROCEDURAL BREAKDOWN) */}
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
                  ● REC [3D SOIL TESTING LAB WORKFLOW]
                </span>
                <span className="text-xs font-mono text-rose-400 bg-rose-950/60 px-2 py-0.5 rounded-md border border-rose-800/60 hidden sm:inline">
                  Walkley-Black + 105°C Oven Desiccation
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono text-slate-300">
                <span className="text-amber-400 font-bold">SAMPLE: S-0147 to S-0426</span>
                <span className="text-slate-600">•</span>
                <span className="text-rose-400 font-bold">TEMP: 105.0°C</span>
                <span className="text-slate-600">•</span>
                <span className="text-cyan-400 font-bold">LATENCY: 35 DAYS</span>
              </div>
            </div>

            {/* Video Canvas Viewport */}
            <div className="w-full h-[480px] sm:h-[580px] relative bg-slate-950 flex items-center justify-center overflow-hidden">
              <canvas
                ref={canvasTourRef}
                className="w-full h-full object-cover block cursor-pointer"
                onClick={() => setIsVideoPlaying(!isVideoPlaying)}
              />

              {/* Subtitles / Closed Captions */}
              {showVideoCC && (
                <div className="absolute bottom-4 left-4 right-4 z-20 pointer-events-none flex justify-center">
                  <div className="bg-slate-950/90 backdrop-blur-md border border-slate-700/80 text-white px-5 py-2.5 rounded-2xl max-w-3xl text-center shadow-2xl space-y-1 animate-fadeIn">
                    <div className="text-xs sm:text-sm font-semibold text-rose-300">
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

            {/* Video Control Bar & Scrubber */}
            <div className="bg-slate-900/95 backdrop-blur-md px-4 py-3 border-t border-slate-800 flex flex-col gap-2 z-20">
              {/* Scrubber Range */}
              <div className="relative flex items-center group/scrub">
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="0.1"
                  value={videoProgress}
                  onChange={handleScrub}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500 focus:outline-none"
                />
              </div>

              {/* Controls Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 text-slate-300 font-mono text-xs">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white transition-colors"
                  >
                    {isVideoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                  </button>

                  <button
                    onClick={() => jumpTime(-5)}
                    className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                    title="Rewind 5s"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => jumpTime(5)}
                    className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                    title="Forward 5s"
                  >
                    <RotateCw className="w-4 h-4" />
                  </button>

                  <span className="font-bold text-white">
                    {formatTime(videoCurrentTime)} / {formatTime(videoDuration)}
                  </span>
                </div>

                {/* Chapter Buttons */}
                <div className="hidden lg:flex items-center gap-1.5">
                  {videoChapters.map((ch, idx) => (
                    <button
                      key={ch.id}
                      onClick={() => handleSeekChapter(ch.time, ch.hotspotId)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                        activeChapterIndex === idx
                          ? 'bg-rose-600 text-white shadow-sm'
                          : 'bg-slate-800/60 hover:bg-slate-800 text-slate-400'
                      }`}
                    >
                      <span>{ch.badge}</span>
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={cyclePlaybackRate}
                    className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold"
                  >
                    {playbackRate}x
                  </button>

                  <button
                    onClick={() => setShowVideoCC(!showVideoCC)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      showVideoCC ? 'bg-rose-600 text-white' : 'hover:bg-slate-800 text-slate-400'
                    }`}
                    title="Toggle Subtitles"
                  >
                    <Subtitles className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setIsLooping(!isLooping)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      isLooping ? 'text-rose-400' : 'text-slate-500'
                    }`}
                    title="Loop"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>

                  <button
                    onClick={toggleFullscreen}
                    className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* MODE 2: INTERACTIVE 3D WEBGL LAB WORKBENCH */}
        {/* ================================================================= */}
        {activeMainView === 'webgl' && (
          <div className="bg-slate-950 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col">
            <div className="bg-slate-900/90 px-4 py-3 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-slate-300">
              <span className="text-rose-400 font-bold">Interactive 3D WebGL Simulation • Drag to Rotate • Scroll to Zoom</span>
              <span className="text-slate-500">Core Cylinder • 105°C Drying Oven • Titration Burette Stand</span>
            </div>

            <div ref={mountRef} className="w-full h-[520px] bg-slate-950 relative" />
          </div>
        )}

        {/* ================================================================= */}
        {/* MODE 3: 3D ASSET STUDIO (OPTION 1 & OPTION 2 RENDERS) */}
        {/* ================================================================= */}
        {activeMainView === 'renders' && (
          <div className="bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl p-6 sm:p-8 space-y-6">
            
            {/* Header Controls & Option Sub-tabs */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-800">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                  <h3 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-400" />
                    <span>3D Soil Lab Testing Method Assets Showcase</span>
                  </h3>
                </div>
                <p className="text-xs text-slate-400 font-mono">
                  Engineered 3D models representing traditional soil carbon laboratory testing apparatus (Spline / Midjourney / Meshy / Blender optimized)
                </p>
              </div>

              {/* Sub-tabs: Option 1 vs Option 2 vs Dual Side-by-Side */}
              <div className="flex flex-wrap items-center gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 self-start lg:self-auto">
                <button
                  onClick={() => {
                    setSelectedAssetOption('option1');
                    setActivePinId(null);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 ${
                    selectedAssetOption === 'option1'
                      ? 'bg-rose-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Boxes className="w-3.5 h-3.5" />
                  <span>Option 1: Modern Isometric 3D</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-950 text-rose-300 font-normal">
                    UI/Spline
                  </span>
                </button>

                <button
                  onClick={() => {
                    setSelectedAssetOption('option2');
                    setActivePinId(null);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 ${
                    selectedAssetOption === 'option2'
                      ? 'bg-rose-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <FlaskConical className="w-3.5 h-3.5" />
                  <span>Option 2: Photorealistic Scientific</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-950 text-rose-300 font-normal">
                    High-Impact
                  </span>
                </button>

                <button
                  onClick={() => {
                    setSelectedAssetOption('compare');
                    setActivePinId(null);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 ${
                    selectedAssetOption === 'compare'
                      ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Split className="w-3.5 h-3.5" />
                  <span>Side-by-Side Dual View</span>
                </button>
              </div>
            </div>

            {/* ============================================================= */}
            {/* VIEW 1: OPTION 1 - CLEAN MODERN 3D ISOMETRIC MODEL */}
            {/* ============================================================= */}
            {selectedAssetOption === 'option1' && (
              <div className="space-y-6">
                
                {/* High-Resolution Interactive Render Container */}
                <div className="relative rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-950 shadow-2xl group">
                  
                  {/* Top HUD Overlay */}
                  <div className="absolute top-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                    <div className="pointer-events-auto flex items-center gap-2 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700 text-white text-xs font-mono">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span className="font-bold">OPTION 1: CLEAN MODERN 3D ISOMETRIC</span>
                      <span className="text-slate-400 hidden sm:inline">• Best for Interactive Web & 3D UI</span>
                    </div>

                    <div className="pointer-events-auto flex items-center gap-2">
                      <div className="hidden md:flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700 text-[11px] font-mono text-amber-300">
                        <span>Octane Render</span>
                        <span className="text-slate-600">|</span>
                        <span>8K Resolution</span>
                        <span className="text-slate-600">|</span>
                        <span>16:9 AR</span>
                      </div>
                      <button
                        onClick={() =>
                          setZoomedImage({
                            src: soilLabIsometricUrl,
                            title: 'Option 1: Clean Modern 3D Isometric Soil Lab Setup',
                            subtitle: 'Glass soil core cylinder, analytical balance, reagent beaker, and digital spectrometer',
                            prompt: OPTION_1_PROMPT,
                          })
                        }
                        className="px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 backdrop-blur-md border border-slate-700 text-white text-xs font-mono font-bold flex items-center gap-1.5 transition-colors shadow-lg cursor-pointer"
                        title="Click to Zoom Fullscreen"
                      >
                        <ZoomIn className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Fullscreen HD</span>
                      </button>
                    </div>
                  </div>

                  {/* 3D Image Display with Hotspots */}
                  <div className="relative w-full aspect-[16/9] max-h-[580px] bg-slate-950 flex items-center justify-center overflow-hidden">
                    <img
                      src={instantIsoUrl}
                      alt="Option 1: Clean Modern 3D Isometric Soil Lab Model"
                      loading="eager"
                      decoding="sync"
                      className="w-full h-full object-contain cursor-zoom-in"
                      onClick={() =>
                        setZoomedImage({
                          src: instantIsoUrl,
                          title: 'Option 1: Clean Modern 3D Isometric Soil Lab Setup',
                          subtitle: 'Glass soil core cylinder, analytical balance, reagent beaker, and digital spectrometer',
                          prompt: OPTION_1_PROMPT,
                        })
                      }
                    />

                    {/* Interactive Hotspot Pin 1: Glass Soil Core */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActivePinId(activePinId === 'p1_core' ? null : 'p1_core');
                      }}
                      style={{ left: '26%', top: '50%' }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 group/pin p-1.5 rounded-full transition-all ${
                        activePinId === 'p1_core'
                          ? 'bg-amber-500 scale-125 ring-4 ring-amber-400/60'
                          : 'bg-slate-900/90 hover:bg-amber-500 border-2 border-amber-400 text-amber-300 hover:text-white shadow-lg'
                      }`}
                      title="Glass Soil Core Cylinder"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400 block animate-ping" />
                      <div className="hidden group-hover/pin:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-slate-950 text-white text-[11px] p-2 rounded-xl border border-slate-700 shadow-xl pointer-events-none font-mono">
                        <strong className="text-amber-400 block">Soil Core Cylinder</strong>
                        Layered earth and roots in transparent sampling cylinder
                      </div>
                    </button>

                    {/* Interactive Hotspot Pin 2: Analytical Balance Scale */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActivePinId(activePinId === 'p1_balance' ? null : 'p1_balance');
                      }}
                      style={{ left: '46%', top: '68%' }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 group/pin p-1.5 rounded-full transition-all ${
                        activePinId === 'p1_balance'
                          ? 'bg-cyan-500 scale-125 ring-4 ring-cyan-400/60'
                          : 'bg-slate-900/90 hover:bg-cyan-500 border-2 border-cyan-400 text-cyan-300 hover:text-white shadow-lg'
                      }`}
                      title="Analytical Balance Scale"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 block" />
                      <div className="hidden group-hover/pin:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-slate-950 text-white text-[11px] p-2 rounded-xl border border-slate-700 shadow-xl pointer-events-none font-mono">
                        <strong className="text-cyan-400 block">Analytical Balance</strong>
                        0.0001g digital tare balance for gravimetric baseline
                      </div>
                    </button>

                    {/* Interactive Hotspot Pin 3: Glass Beaker with Reagent */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActivePinId(activePinId === 'p1_beaker' ? null : 'p1_beaker');
                      }}
                      style={{ left: '64%', top: '60%' }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 group/pin p-1.5 rounded-full transition-all ${
                        activePinId === 'p1_beaker'
                          ? 'bg-rose-500 scale-125 ring-4 ring-rose-400/60'
                          : 'bg-slate-900/90 hover:bg-rose-500 border-2 border-rose-400 text-rose-300 hover:text-white shadow-lg'
                      }`}
                      title="Chemical Reagent Solution"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400 block" />
                      <div className="hidden group-hover/pin:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-slate-950 text-white text-[11px] p-2 rounded-xl border border-slate-700 shadow-xl pointer-events-none font-mono">
                        <strong className="text-rose-400 block">Reagent Beaker</strong>
                        K2Cr2O7 + conc. H2SO4 chemical wet oxidation mixture
                      </div>
                    </button>

                    {/* Interactive Hotspot Pin 4: Digital Soil Spectrometer */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActivePinId(activePinId === 'p1_spectrometer' ? null : 'p1_spectrometer');
                      }}
                      style={{ left: '80%', top: '48%' }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 group/pin p-1.5 rounded-full transition-all ${
                        activePinId === 'p1_spectrometer'
                          ? 'bg-purple-500 scale-125 ring-4 ring-purple-400/60'
                          : 'bg-slate-900/90 hover:bg-purple-500 border-2 border-purple-400 text-purple-300 hover:text-white shadow-lg'
                      }`}
                      title="Digital Soil Spectrometer"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-purple-400 block" />
                      <div className="hidden group-hover/pin:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-slate-950 text-white text-[11px] p-2 rounded-xl border border-slate-700 shadow-xl pointer-events-none font-mono">
                        <strong className="text-purple-400 block">Soil Spectrometer</strong>
                        Optical absorbance readout for SOC titration endpoint
                      </div>
                    </button>

                  </div>

                  {/* Bottom Image Sub-strip */}
                  <div className="bg-slate-950/90 backdrop-blur-md px-4 py-2.5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-300">
                    <div className="flex items-center gap-3">
                      <span className="text-slate-400">Interactive Hotspots:</span>
                      <span className="text-amber-400">● 1. Soil Core</span>
                      <span className="text-cyan-400">● 2. Balance</span>
                      <span className="text-rose-400">● 3. Reagent</span>
                      <span className="text-purple-400">● 4. Spectrometer</span>
                    </div>
                    <span className="text-slate-500 text-[11px]">Click pins for technical specs or click image to zoom</span>
                  </div>
                </div>

                {/* Active Pin Detailed Callout (if selected) */}
                {activePinId && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-amber-500/40 shadow-xl space-y-2 animate-fadeIn">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                        Component Deep Dive
                      </span>
                      <button
                        onClick={() => setActivePinId(null)}
                        className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {activePinId === 'p1_core' && (
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-white">Glass Soil Core Sampling Cylinder (0-60cm Layered Horizon)</h4>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans">
                          Displays stratified topsoil, root rhizosphere, and mineral sub-soil horizons within a borosilicate cylinder. In traditional lab procedures, extracting this core destroys localized taproots and mycorrhizal mycelium, precluding repeated measurements at the same coordinates.
                        </p>
                        <div className="text-[11px] font-mono text-amber-400 pt-1">
                          Specs: 50mm diameter borosilicate glass • 600mm height • Graduated volumetric markings
                        </div>
                      </div>
                    )}

                    {activePinId === 'p1_balance' && (
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-white">Digital Analytical Balance Scale (0.0001g Precision)</h4>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans">
                          High-precision electromagnetic force restoration balance used for measuring exact soil mass before and after 105°C desiccation in ASTM D2216 and ISO 11465 moisture and bulk density standards.
                        </p>
                        <div className="text-[11px] font-mono text-cyan-400 pt-1">
                          Specs: 0.1 mg tare readability • Glass draft shield • RS232 laboratory telemetry output
                        </div>
                      </div>
                    )}

                    {activePinId === 'p1_beaker' && (
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-white">Glass Beaker with Acid Reagent (Walkley-Black Wet Oxidation)</h4>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans">
                          Borosilicate glass vessel containing 1N K2Cr2O7 and concentrated H2SO4. Produces an exothermic reaction reaching 120°C that oxidizes soil carbon into CO2 while converting dichromate into hazardous hexavalent chromium (Cr6+) waste.
                        </p>
                        <div className="text-[11px] font-mono text-rose-400 pt-1">
                          Chemistry: 2 Cr2O7(2-) + 3 C + 16 H+ → 4 Cr(3+) + 3 CO2 + 8 H2O
                        </div>
                      </div>
                    )}

                    {activePinId === 'p1_spectrometer' && (
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-white">Digital Soil Spectrometer / Colorimetric Sensor Unit</h4>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans">
                          Automated optical absorbance spectrophotometer operating at 590nm/660nm to detect spectral color transitions during titration, providing digital confirmation of organic carbon percentages.
                        </p>
                        <div className="text-[11px] font-mono text-purple-400 pt-1">
                          Specs: Dual-beam UV-Vis • 0.001 Abs repeatability • Calibrated to ICAR Day-0 baselines
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Prompt Box with 1-Click Copy */}
                <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400">
                        <Sparkles className="w-4 h-4" />
                      </span>
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider">
                          Option 1 Generation Prompt
                        </h4>
                        <span className="text-[11px] text-slate-400">
                          Optimized for Spline 3D Web Scenes, Midjourney v6.0, Meshy 3D, and Blender Eevee/Cycles
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleCopyPrompt(OPTION_1_PROMPT, 'prompt1')}
                      className={`px-3.5 py-1.5 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 ${
                        copiedPrompt === 'prompt1'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700'
                      }`}
                    >
                      {copiedPrompt === 'prompt1' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-white" />
                          <span>Copied to Clipboard!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Prompt</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800/80 font-mono text-xs text-slate-300 leading-relaxed break-words select-all">
                    {OPTION_1_PROMPT}
                  </div>

                  {/* Technical Asset Metadata Badges */}
                  <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-mono text-slate-400">
                    <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                      Format: 16:9 AR
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                      Engine: Octane 8K
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                      Lighting: High-Key Soft Studio
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                      Materials: Matte Clay + Frosted Glass
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                      Recommended: Spline WebGL / Modern SaaS UI
                    </span>
                  </div>
                </div>

                {/* 4 Feature Architecture Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex items-center gap-2 text-amber-400 font-bold text-xs font-mono">
                      <span>⛏️</span>
                      <span>Glass Core Cylinder</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">
                      Demonstrates destructive core extraction that tears living taproots and alters bulk density across the root rhizosphere.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs font-mono">
                      <span>⚖️</span>
                      <span>Analytical Scale</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">
                      High-precision balance establishes the Day-0 gravimetric benchmark to calibrate the ESP32-S3 Random Forest Edge AI.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex items-center gap-2 text-rose-400 font-bold text-xs font-mono">
                      <span>🧪</span>
                      <span>Reagent Beaker</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">
                      Reflects the hazardous potassium dichromate wet oxidation step which produces carcinogenic Cr6+ waste byproducts.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex items-center gap-2 text-purple-400 font-bold text-xs font-mono">
                      <span>📡</span>
                      <span>Digital Spectrometer</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">
                      Measures light transmittance at 590nm to compute SOC%, replacing manual human eye titration variability.
                    </p>
                  </div>
                </div>

              </div>
            )}

            {/* ============================================================= */}
            {/* VIEW 2: OPTION 2 - PHOTOREALISTIC SCIENTIFIC ASSET */}
            {/* ============================================================= */}
            {selectedAssetOption === 'option2' && (
              <div className="space-y-6">
                
                {/* High-Resolution Interactive Render Container */}
                <div className="relative rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-950 shadow-2xl group">
                  
                  {/* Top HUD Overlay */}
                  <div className="absolute top-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                    <div className="pointer-events-auto flex items-center gap-2 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700 text-white text-xs font-mono">
                      <span className="w-2 h-2 rounded-full bg-cyan-400" />
                      <span className="font-bold">OPTION 2: PHOTOREALISTIC SCIENTIFIC ASSET</span>
                      <span className="text-slate-400 hidden sm:inline">• Best for High-Impact Visuals & Pitch Decks</span>
                    </div>

                    <div className="pointer-events-auto flex items-center gap-2">
                      <div className="hidden md:flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700 text-[11px] font-mono text-cyan-300">
                        <span>Cinematic Studio</span>
                        <span className="text-slate-600">|</span>
                        <span>Glass Refraction</span>
                        <span className="text-slate-600">|</span>
                        <span>Ambient Occlusion</span>
                      </div>
                      <button
                        onClick={() =>
                          setZoomedImage({
                            src: soilLabPhotorealUrl,
                            title: 'Option 2: Photorealistic Soil Organic Carbon (SOC) Lab Asset',
                            subtitle: 'Open glass core cylinder, micro-pipettes, centrifuge tubes, and digital testing unit',
                            prompt: OPTION_2_PROMPT,
                          })
                        }
                        className="px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 backdrop-blur-md border border-slate-700 text-white text-xs font-mono font-bold flex items-center gap-1.5 transition-colors shadow-lg cursor-pointer"
                        title="Click to Zoom Fullscreen"
                      >
                        <ZoomIn className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Fullscreen HD</span>
                      </button>
                    </div>
                  </div>

                  {/* 3D Image Display with Hotspots */}
                  <div className="relative w-full aspect-[16/9] max-h-[580px] bg-slate-950 flex items-center justify-center overflow-hidden">
                    <img
                      src={instantPhotoUrl}
                      alt="Option 2: Photorealistic Scientific Soil Lab Asset"
                      loading="eager"
                      decoding="sync"
                      className="w-full h-full object-contain cursor-zoom-in"
                      onClick={() =>
                        setZoomedImage({
                          src: instantPhotoUrl,
                          title: 'Option 2: Photorealistic Soil Organic Carbon (SOC) Lab Asset',
                          subtitle: 'Open glass core cylinder, micro-pipettes, centrifuge tubes, and digital testing unit',
                          prompt: OPTION_2_PROMPT,
                        })
                      }
                    />

                    {/* Interactive Hotspot Pin 1: Open Glass Core Cylinder */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActivePinId(activePinId === 'p2_core' ? null : 'p2_core');
                      }}
                      style={{ left: '32%', top: '52%' }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 group/pin p-1.5 rounded-full transition-all ${
                        activePinId === 'p2_core'
                          ? 'bg-amber-500 scale-125 ring-4 ring-amber-400/60'
                          : 'bg-slate-900/90 hover:bg-amber-500 border-2 border-amber-400 text-amber-300 hover:text-white shadow-lg'
                      }`}
                      title="Open Glass Core Cylinder"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400 block animate-ping" />
                      <div className="hidden group-hover/pin:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-slate-950 text-white text-[11px] p-2 rounded-xl border border-slate-700 shadow-xl pointer-events-none font-mono">
                        <strong className="text-amber-400 block">Structured Core Layer</strong>
                        Natural soil horizons with realistic glass refraction & textures
                      </div>
                    </button>

                    {/* Interactive Hotspot Pin 2: Micro-Pipettes */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActivePinId(activePinId === 'p2_pipette' ? null : 'p2_pipette');
                      }}
                      style={{ left: '54%', top: '40%' }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 group/pin p-1.5 rounded-full transition-all ${
                        activePinId === 'p2_pipette'
                          ? 'bg-cyan-500 scale-125 ring-4 ring-cyan-400/60'
                          : 'bg-slate-900/90 hover:bg-cyan-500 border-2 border-cyan-400 text-cyan-300 hover:text-white shadow-lg'
                      }`}
                      title="Precision Micro-Pipettes"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 block" />
                      <div className="hidden group-hover/pin:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-slate-950 text-white text-[11px] p-2 rounded-xl border border-slate-700 shadow-xl pointer-events-none font-mono">
                        <strong className="text-cyan-400 block">Micro-Pipettes</strong>
                        Dispenses micro-liter aliquots of acid & diphenylamine indicator
                      </div>
                    </button>

                    {/* Interactive Hotspot Pin 3: Centrifuge Tubes */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActivePinId(activePinId === 'p2_centrifuge' ? null : 'p2_centrifuge');
                      }}
                      style={{ left: '70%', top: '62%' }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 group/pin p-1.5 rounded-full transition-all ${
                        activePinId === 'p2_centrifuge'
                          ? 'bg-emerald-500 scale-125 ring-4 ring-emerald-400/60'
                          : 'bg-slate-900/90 hover:bg-emerald-500 border-2 border-emerald-400 text-emerald-300 hover:text-white shadow-lg'
                      }`}
                      title="Soil Centrifuge Tubes"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 block" />
                      <div className="hidden group-hover/pin:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-slate-950 text-white text-[11px] p-2 rounded-xl border border-slate-700 shadow-xl pointer-events-none font-mono">
                        <strong className="text-emerald-400 block">Centrifuge Tubes</strong>
                        High-speed density fractionation of organic carbon fractions
                      </div>
                    </button>

                    {/* Interactive Hotspot Pin 4: Digital Chemical Testing Console */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActivePinId(activePinId === 'p2_console' ? null : 'p2_console');
                      }}
                      style={{ left: '85%', top: '48%' }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 group/pin p-1.5 rounded-full transition-all ${
                        activePinId === 'p2_console'
                          ? 'bg-rose-500 scale-125 ring-4 ring-rose-400/60'
                          : 'bg-slate-900/90 hover:bg-rose-500 border-2 border-rose-400 text-rose-300 hover:text-white shadow-lg'
                      }`}
                      title="Digital Chemical Testing Unit"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400 block" />
                      <div className="hidden group-hover/pin:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-slate-950 text-white text-[11px] p-2 rounded-xl border border-slate-700 shadow-xl pointer-events-none font-mono">
                        <strong className="text-rose-400 block">Digital Testing Unit</strong>
                        Enterprise certification terminal for registry audit compliance
                      </div>
                    </button>

                  </div>

                  {/* Bottom Image Sub-strip */}
                  <div className="bg-slate-950/90 backdrop-blur-md px-4 py-2.5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-300">
                    <div className="flex items-center gap-3">
                      <span className="text-slate-400">Interactive Hotspots:</span>
                      <span className="text-amber-400">● 1. Open Core Cylinder</span>
                      <span className="text-cyan-400">● 2. Micro-Pipettes</span>
                      <span className="text-emerald-400">● 3. Centrifuge Tubes</span>
                      <span className="text-rose-400">● 4. Testing Console</span>
                    </div>
                    <span className="text-slate-500 text-[11px]">Click pins for technical specs or click image to zoom</span>
                  </div>
                </div>

                {/* Active Pin Detailed Callout (if selected) */}
                {activePinId && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-cyan-500/40 shadow-xl space-y-2 animate-fadeIn">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
                        Scientific Equipment Deep Dive
                      </span>
                      <button
                        onClick={() => setActivePinId(null)}
                        className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {activePinId === 'p2_core' && (
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-white">Open Glass Core Cylinder (Stratified Aggregate Structure)</h4>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans">
                          A high-detail scientific glass cylinder holding an intact core section. Displays macro-aggregates, root channels, and mineral sub-soil density gradients before drying and grinding destroy the soil's natural structure.
                        </p>
                        <div className="text-[11px] font-mono text-amber-400 pt-1">
                          Optical Properties: Realistic glass refraction index n=1.52 • Subsurface soil scattering
                        </div>
                      </div>
                    )}

                    {activePinId === 'p2_pipette' && (
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-white">Scientific Micro-Pipette Array (10–1000 µL Range)</h4>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans">
                          Autoclavable air-displacement pipettes used to dose exact concentrations of diphenylamine indicator, orthophosphoric acid (H3PO4), and ferrous sulfate titrant for stoichiometric equivalence.
                        </p>
                        <div className="text-[11px] font-mono text-cyan-400 pt-1">
                          Accuracy: ±0.6% systematic error • Dual O-ring seal • Polypropylene disposable tips
                        </div>
                      </div>
                    )}

                    {activePinId === 'p2_centrifuge' && (
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-white">Precision Soil Centrifuge Tubes (50 mL Falcon Conical)</h4>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans">
                          Used to spin down suspended soil particles at 4,000 RPM, isolating heavy mineral-associated organic matter (MAOM) from light particulate organic matter (POM) fractions.
                        </p>
                        <div className="text-[11px] font-mono text-emerald-400 pt-1">
                          Protocol: Sodium polytungstate density separation (1.85 g/cm³)
                        </div>
                      </div>
                    )}

                    {activePinId === 'p2_console' && (
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-white">Digital Chemical Testing Unit (Enterprise Carbon Registry Verifier)</h4>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans">
                          Laboratory instrumentation console that records sample barcodes, titration endpoint pH/redox slopes, and transmits certified PDF records to international carbon registries (Verra, Gold Standard, GCC).
                        </p>
                        <div className="text-[11px] font-mono text-rose-400 pt-1">
                          Compliance: ISO 17025 certified lab data feed • Encrypted hash baselines
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Prompt Box with 1-Click Copy */}
                <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400">
                        <Sparkles className="w-4 h-4" />
                      </span>
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider">
                          Option 2 Generation Prompt
                        </h4>
                        <span className="text-[11px] text-slate-400">
                          Optimized for Photorealistic 3D Renders, Cinematic Studio Lighting, and High-Impact Presentation Visuals
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleCopyPrompt(OPTION_2_PROMPT, 'prompt2')}
                      className={`px-3.5 py-1.5 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 ${
                        copiedPrompt === 'prompt2'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700'
                      }`}
                    >
                      {copiedPrompt === 'prompt2' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-white" />
                          <span>Copied to Clipboard!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Prompt</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800/80 font-mono text-xs text-slate-300 leading-relaxed break-words select-all">
                    {OPTION_2_PROMPT}
                  </div>

                  {/* Technical Asset Metadata Badges */}
                  <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-mono text-slate-400">
                    <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                      Style: Photorealistic 3D Studio
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                      Effects: Ambient Occlusion & Volumetric Lighting
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                      Refraction: Realistic Glass Caustics
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                      Clean: Isolated Asset (No Blur/Noise)
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                      Recommended: High-Impact Visuals / Verifier Deck
                    </span>
                  </div>
                </div>

                {/* 4 Feature Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs font-mono">
                      <span>🔬</span>
                      <span>Scientific Authenticity</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">
                      Features genuine SOC laboratory equipment including precision centrifuge tubes and volumetric pipettes.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs font-mono">
                      <span>✨</span>
                      <span>Physically-Based Glass</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">
                      Accurate dielectric refraction and caustic highlights highlight laboratory-grade borosilicate glassware.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex items-center gap-2 text-amber-400 font-bold text-xs font-mono">
                      <span>🌱</span>
                      <span>Layered Soil Detail</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">
                      High-frequency soil particle displacement showcases organic humus transitions into mineral clay.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex items-center gap-2 text-rose-400 font-bold text-xs font-mono">
                      <span>💻</span>
                      <span>Digital MRV Link</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">
                      Connects wet chemical testing to international registry standards for baseline carbon credit minting.
                    </p>
                  </div>
                </div>

              </div>
            )}

            {/* ============================================================= */}
            {/* VIEW 3: DUAL SIDE-BY-SIDE COMPARISON */}
            {/* ============================================================= */}
            {selectedAssetOption === 'compare' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* Left Column: Option 1 */}
                  <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden space-y-3 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-amber-400">
                        OPTION 1: MODERN ISOMETRIC
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">Web/3D UI Optimized</span>
                    </div>
                    
                    <div
                      onClick={() =>
                        setZoomedImage({
                          src: soilLabIsometricUrl,
                          title: 'Option 1: Clean Modern 3D Isometric Soil Lab Setup',
                          subtitle: 'Glass soil core cylinder, analytical balance, reagent beaker, and digital spectrometer',
                          prompt: OPTION_1_PROMPT,
                        })
                      }
                      className="aspect-[16/9] rounded-xl overflow-hidden bg-black cursor-pointer border border-slate-800 hover:border-amber-400/60 transition-colors group relative"
                    >
                      <img
                        src={instantIsoUrl}
                        alt="Option 1 Isometric"
                        loading="eager"
                        decoding="sync"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-3">
                        <span className="text-xs font-mono text-white flex items-center gap-1.5">
                          <ZoomIn className="w-3.5 h-3.5 text-amber-400" />
                          <span>Click to Inspect Fullscreen</span>
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleCopyPrompt(OPTION_1_PROMPT, 'p1_side')}
                      className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-amber-300 font-mono text-xs flex items-center justify-center gap-2 transition-colors"
                    >
                      {copiedPrompt === 'p1_side' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Copied Option 1 Prompt</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Option 1 Prompt</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Right Column: Option 2 */}
                  <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden space-y-3 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-cyan-400">
                        OPTION 2: PHOTOREALISTIC SCIENTIFIC
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">High-Impact Visuals</span>
                    </div>

                    <div
                      onClick={() =>
                        setZoomedImage({
                          src: soilLabPhotorealUrl,
                          title: 'Option 2: Photorealistic Soil Organic Carbon (SOC) Lab Asset',
                          subtitle: 'Open glass core cylinder, micro-pipettes, centrifuge tubes, and digital testing unit',
                          prompt: OPTION_2_PROMPT,
                        })
                      }
                      className="aspect-[16/9] rounded-xl overflow-hidden bg-black cursor-pointer border border-slate-800 hover:border-cyan-400/60 transition-colors group relative"
                    >
                      <img
                        src={instantPhotoUrl}
                        alt="Option 2 Photoreal"
                        loading="eager"
                        decoding="sync"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-3">
                        <span className="text-xs font-mono text-white flex items-center gap-1.5">
                          <ZoomIn className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Click to Inspect Fullscreen</span>
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleCopyPrompt(OPTION_2_PROMPT, 'p2_side')}
                      className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 font-mono text-xs flex items-center justify-center gap-2 transition-colors"
                    >
                      {copiedPrompt === 'p2_side' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Copied Option 2 Prompt</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Option 2 Prompt</span>
                        </>
                      )}
                    </button>
                  </div>

                </div>

                {/* Comparative Matrix Table */}
                <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 space-y-4">
                  <h4 className="text-sm font-mono font-bold text-white flex items-center gap-2">
                    <Scale className="w-4 h-4 text-emerald-400" />
                    <span>Comparative Technical Specification Matrix</span>
                  </h4>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-mono">
                      <thead>
                        <tr className="border-b border-slate-800 text-slate-400">
                          <th className="pb-3 font-bold">Parameter</th>
                          <th className="pb-3 font-bold text-amber-400">Option 1: Modern Isometric</th>
                          <th className="pb-3 font-bold text-cyan-400">Option 2: Photorealistic Scientific</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 text-slate-300">
                        <tr>
                          <td className="py-2.5 text-slate-400">Primary Objective</td>
                          <td className="py-2.5">Interactive Web/3D UI & Digital Dashboards</td>
                          <td className="py-2.5">High-Impact Pitch Visuals & Registry Audits</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 text-slate-400">Visual Aesthetic</td>
                          <td className="py-2.5">Minimalist industrial, clean clay & frosted glass</td>
                          <td className="py-2.5">Scientific research studio, realistic refraction</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 text-slate-400">Lighting Setup</td>
                          <td className="py-2.5">High-key, soft neutral studio lighting</td>
                          <td className="py-2.5">Cinematic studio, ambient occlusion, caustics</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 text-slate-400">Key Equipment Depicted</td>
                          <td className="py-2.5">Glass core cylinder, balance scale, beaker, spectrometer</td>
                          <td className="py-2.5">Open glass core, micro-pipettes, centrifuge tubes, console</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 text-slate-400">Recommended 3D Platforms</td>
                          <td className="py-2.5">Spline 3D, Three.js WebGL, Meshy, Blender Eevee</td>
                          <td className="py-2.5">Blender Cycles, Unreal Engine 5, Octane, KeyShot</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 text-slate-400">Aspect Ratio & Resolution</td>
                          <td className="py-2.5">16:9 • 8K Octane Render</td>
                          <td className="py-2.5">16:9 • High-Resolution Studio Render</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}

          </div>
        )}

        {/* ================================================================= */}
        {/* MODE 4: REFERENCE PICTURE & SCHEMATICS VIEWER */}
        {/* ================================================================= */}
        {activeMainView === 'schematic' && (
          <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="text-sm font-mono font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-400" />
                <span>Reference Schematic: Ground-Truth In-Situ Sensor Alternative</span>
              </div>
              <span className="text-xs font-mono text-slate-400">Kept for technical comparison</span>
            </div>

            <div className="w-full h-[480px] bg-black rounded-2xl overflow-hidden flex items-center justify-center border border-slate-800">
              <img
                src={instantSubsoilRenderUrl}
                alt="Sub-soil Reference Architecture"
                loading="eager"
                decoding="sync"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        )}

      </div>

      {/* 4. CHAPTER BREAKDOWN CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {videoChapters.map((ch, idx) => (
          <div
            key={ch.id}
            onClick={() => handleSeekChapter(ch.time, ch.hotspotId)}
            className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 ${
              activeChapterIndex === idx
                ? 'bg-rose-950/30 border-rose-500 text-white shadow-lg shadow-rose-950/20'
                : 'bg-white border-slate-200 text-slate-700 hover:border-rose-300'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-mono font-bold">
              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-rose-500">
                {ch.badge}
              </span>
              <span className="text-base">{ch.icon}</span>
            </div>
            <h4 className="font-bold text-xs sm:text-sm line-clamp-2">
              {ch.title}
            </h4>
            <p className="text-[11px] text-slate-500 line-clamp-2">
              {language === 'TA' ? ch.subtitleTA : ch.subtitleEN}
            </p>
          </div>
        ))}
      </div>

      {/* ================================================================= */}
      {/* 5. CRITICAL DISADVANTAGES & BOTTLENECKS SECTION (USER SPECIFIED) */}
      {/* ================================================================= */}
      <div className="bg-gradient-to-br from-rose-50 via-amber-50 to-orange-50 border-2 border-rose-300 rounded-3xl p-6 sm:p-8 space-y-6 shadow-md">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-rose-200">
          <div className="flex items-center gap-3 text-rose-950">
            <div className="p-2.5 rounded-2xl bg-rose-600 text-white shadow-md">
              <AlertTriangle className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-rose-950 tracking-tight">
                {language === 'TA'
                  ? 'பாரம்பரிய மண் பரிசோதனை ஆய்வக முறையின் முக்கிய குறைபாடுகள் & தடைகள்'
                  : 'Critical Disadvantages & Bottlenecks of Traditional Lab Testing Method'}
              </h2>
              <p className="text-xs text-rose-800 font-mono mt-0.5">
                Why destructive chemical coring cannot scale for national agricultural carbon credit verification
              </p>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-rose-200/80 text-rose-900 border border-rose-300 self-start sm:self-auto">
            Traditional Tier-1 Limitation
          </span>
        </div>

        {/* 6 Key Disadvantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          
          {/* Disadvantage 1: Soil Sample Wastage */}
          <div className="p-5 rounded-2xl bg-white border border-rose-200 shadow-sm space-y-2.5 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 text-rose-800 font-black text-sm">
              <span className="p-1.5 bg-rose-100 text-rose-700 rounded-lg">⛏️</span>
              <span>1. Severe Soil Sample Wastage</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Destructive core extraction removes <strong>500g to 1,200g of soil per sample point</strong> (10–25 kg per acre). This physically tears taproots, ruptures mycorrhizal fungal mycelium, and alters rhizosphere bulk density. Once drilled, that exact micro-location is permanently destroyed, making true time-series repeatability impossible.
            </p>
            <div className="text-[10px] font-mono text-rose-700 bg-rose-50 p-2 rounded-lg border border-rose-100">
              Impact: Non-repeatable borehole disturbance & root trauma
            </div>
          </div>

          {/* Disadvantage 2: Time Duration Latency */}
          <div className="p-5 rounded-2xl bg-white border border-rose-200 shadow-sm space-y-2.5 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 text-amber-800 font-black text-sm">
              <span className="p-1.5 bg-amber-100 text-amber-700 rounded-lg">⏳</span>
              <span>2. Prolonged Turnaround Time (20-35 Days)</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              From bagging samples in rural villages to postal dispatch, laboratory queue, <strong>24-hour oven drying at 105°C</strong>, 2mm sieving, acid digestion, titration, and report certification takes <strong>20 to 35+ days</strong>. Farmers cannot adapt regenerative irrigation or fertilizer inputs in real-time based on month-old data.
            </p>
            <div className="text-[10px] font-mono text-amber-700 bg-amber-50 p-2 rounded-lg border border-amber-100">
              Latency: 3 to 5 weeks delay before carbon data is delivered
            </div>
          </div>

          {/* Disadvantage 3: High Recurring Expenses */}
          <div className="p-5 rounded-2xl bg-white border border-rose-200 shadow-sm space-y-2.5 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 text-rose-800 font-black text-sm">
              <span className="p-1.5 bg-rose-100 text-rose-700 rounded-lg">💸</span>
              <span>3. Prohibitive Expenses (₹3,500/sample)</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Chemical soil testing costs <strong>₹1,500 to ₹3,500 ($25–$50) per core</strong>. A standard 10-hectare carbon audit requires 20 to 50 cores per cycle (<strong>₹50,000 to ₹1,75,000 annually</strong>). For smallholder farmers cultivating less than 2 acres, recurring lab fees exceed potential annual carbon credit earnings.
            </p>
            <div className="text-[10px] font-mono text-rose-700 bg-rose-50 p-2 rounded-lg border border-rose-100">
              Burden: High recurring cost barriers price out smallholders
            </div>
          </div>

          {/* Disadvantage 4: 35% Intermediary Fee Deductions */}
          <div className="p-5 rounded-2xl bg-white border border-rose-200 shadow-sm space-y-2.5 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 text-rose-800 font-black text-sm">
              <span className="p-1.5 bg-rose-100 text-rose-700 rounded-lg">🏷️</span>
              <span>4. 35% Intermediary Commission Toll</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Because farmers cannot certify chemical lab reports directly with international carbon registries, verification aggregators, brokers, and testing agencies deduct <strong>30% to 35% of total gross carbon credit revenues</strong> as transaction fees, severely diminishing the farmer’s net payout.
            </p>
            <div className="text-[10px] font-mono text-rose-700 bg-rose-50 p-2 rounded-lg border border-rose-100">
              Broker cut: 35% deducted before farmer receives funds
            </div>
          </div>

          {/* Disadvantage 5: Toxic Hazardous Chemical Waste */}
          <div className="p-5 rounded-2xl bg-white border border-rose-200 shadow-sm space-y-2.5 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 text-rose-800 font-black text-sm">
              <span className="p-1.5 bg-rose-100 text-rose-700 rounded-lg">☣️</span>
              <span>5. Toxic Hexavalent Chromium Waste</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Walkley-Black wet oxidation uses concentrated sulfuric acid (H2SO4) and potassium dichromate (K2Cr2O7), releasing an exothermic 120°C heat of reaction. The waste contains <strong>toxic hexavalent chromium (Cr6+)</strong>—a potent carcinogen that poses acute handling hazards and hazardous industrial waste disposal issues.
            </p>
            <div className="text-[10px] font-mono text-rose-700 bg-rose-50 p-2 rounded-lg border border-rose-100">
              Hazard: Carcinogenic Cr6+ toxic waste byproduct
            </div>
          </div>

          {/* Disadvantage 6: Static Point-in-Time Snapshot */}
          <div className="p-5 rounded-2xl bg-white border border-rose-200 shadow-sm space-y-2.5 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 text-slate-800 font-black text-sm">
              <span className="p-1.5 bg-slate-100 text-slate-700 rounded-lg">📉</span>
              <span>6. Static Snapshot vs. Real-Time Dynamics</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Soil carbon is not static—it undergoes continuous diurnal microbial respiration, root exudate pulses, and moisture-driven mineralization. A single chemical test tube snapshot once a year <strong>completely misses 24/7 carbon dynamics</strong>, and extrapolating a 1-gram sample to a 10-acre field introduces up to ±25% sampling error.
            </p>
            <div className="text-[10px] font-mono text-slate-700 bg-slate-100 p-2 rounded-lg border border-slate-200">
              Bias: 1g sieved sample fails to represent dynamic 10-acre field
            </div>
          </div>

        </div>

        {/* Comparison Punchline */}
        <div className="p-4 rounded-2xl bg-emerald-950 text-white flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <span>
              <strong>The CarbonSense Solution:</strong> Continuous, non-destructive, in-situ sub-soil sensing cuts recurring costs by 90% and delivers verified daily carbon growth directly to farmer UPI wallets.
            </span>
          </div>
          <button
            onClick={() => onNavigateToSlide && onNavigateToSlide(3)}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold whitespace-nowrap transition-colors"
          >
            Explore Next Slide: Satellite Sensing →
          </button>
        </div>

      </div>

      {/* Slide Navigation Footnote Ribbon */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200">
        {onNavigateToSlide && (
          <button
            onClick={() => onNavigateToSlide(1)}
            className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous: 01 Vision Splash</span>
          </button>
        )}

        {onNavigateToSlide && (
          <button
            onClick={() => onNavigateToSlide(3)}
            className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-3 shadow-lg shadow-rose-200 transition-all hover:scale-[1.01]"
          >
            <span>Next Slide: 03 Satellite Sensing 3D Video</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Lightbox / Fullscreen High-Resolution Inspection Modal */}
      {zoomedImage && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-xl flex flex-col p-4 sm:p-6 overflow-y-auto animate-fadeIn"
          onClick={() => setZoomedImage(null)}
        >
          <div
            className="max-w-6xl w-full mx-auto my-auto bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <span>{zoomedImage.title}</span>
                </h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">{zoomedImage.subtitle}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopyPrompt(zoomedImage.prompt, 'lightbox_prompt')}
                  className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 ${
                    copiedPrompt === 'lightbox_prompt'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700'
                  }`}
                >
                  {copiedPrompt === 'lightbox_prompt' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-white" />
                      <span>Copied Prompt</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Prompt</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => setZoomedImage(null)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title="Close Fullscreen (Esc)"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* High-Res Viewport */}
            <div className="p-4 sm:p-6 bg-black flex items-center justify-center min-h-[400px] max-h-[70vh] overflow-hidden">
              <img
                src={getInstantMediaUrl(zoomedImage.src)}
                alt={zoomedImage.title}
                loading="eager"
                decoding="sync"
                className="max-h-[68vh] w-auto object-contain rounded-xl shadow-2xl"
              />
            </div>

            {/* Prompt & Meta Footer */}
            <div className="bg-slate-950 px-6 py-4 border-t border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="font-bold text-amber-400">ENGINEERING PROMPT FOR 3D PLATFORMS:</span>
                <span>Aspect Ratio: 16:9 • Isolated Asset</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-slate-300 break-words select-all">
                {zoomedImage.prompt}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
