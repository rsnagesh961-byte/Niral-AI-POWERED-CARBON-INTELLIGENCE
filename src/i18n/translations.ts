export type LanguageCode = 'EN' | 'TA' | 'HI' | 'UR' | 'TE' | 'ML' | 'KN';

export interface TranslationStrings {
  // Topbar & Nav
  selectLanguage: string;
  hearLanguageAgain: string;
  switchToEnglishQuick: string;
  speakingLanguageNotice: string;
  appTitle: string;
  appSubtitle: string;
  page1Name: string;
  page2Name: string;
  page3Name: string;
  page4Name: string;
  page5Name: string;
  page6Name: string;
  page7Name: string;
  page8Name: string;
  page9Name: string;
  page10Name: string;
  labVideoTitle: string;
  labVideoSubtitle: string;
  labChapter1Title: string;
  labChapter2Title: string;
  labChapter3Title: string;
  labChapter4Title: string;
  twinVideoTitle: string;
  twinVideoSubtitle: string;
  satVideoTitle: string;
  satVideoSubtitle: string;
  satChapter1Title: string;
  satChapter2Title: string;
  satChapter3Title: string;
  satChapter4Title: string;
  tabVideoTour: string;
  tab3DWebGL: string;
  tabSchematic: string;
  chapter1Title: string;
  chapter2Title: string;
  chapter3Title: string;
  chapter4Title: string;
  liveSimulation: string;
  paused: string;
  voiceAssistant: string;

  // Page 7 Walkley-Black Chemistry Calibration
  walkleyTitle: string;
  walkleySubtitle: string;
  readOutWalkleyBtn: string;
  readingOutWalkley: string;
  formulaCardTitle: string;
  calcTitle: string;
  blankTitrationLabel: string;
  sampleTitrationLabel: string;
  normalityLabel: string;
  soilWeightLabel: string;
  bulkDensityLabel: string;
  depthLabel: string;
  calculatedSocPercent: string;
  calculatedCarbonStock: string;
  implementationStepsTitle: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  step4Title: string;
  step4Desc: string;
  slideBullet1Title: string;
  slideBullet1Desc: string;
  slideBullet2Title: string;
  slideBullet2Desc: string;
  slideBullet3Title: string;
  slideBullet3Desc: string;
  slideBullet4Title: string;
  slideBullet4Desc: string;
  slideBullet5Title: string;
  slideBullet5Desc: string;

  // Page 6 Benchmark Dashboard
  benchmarkTitle: string;
  benchmarkSubtitle: string;
  readOutComparisonBtn: string;
  readingOutComparison: string;
  colFeature: string;
  colLegacy: string;
  colSatellite: string;
  colOurPlatform: string;
  costSavingsSliderTitle: string;
  landAcreageLabel: string;
  labTestingCost: string;
  satelliteCost: string;
  ourPlatformCost: string;
  totalMoneySaved: string;
  savingsPercentage: string;
  explainRowBtn: string;
  speakingRow: string;

  // Page 1: Vision
  visionBanner: string;
  visionSubtitle: string;
  initializeSystem: string;
  systemInitialized: string;
  naturalRootSystem: string;
  digitalLoraMesh: string;
  subterraneanMicrobial: string;
  encryptedLoraProtocol: string;

  // Page 2: Hardware
  hardwareTitle: string;
  hardwareSubtitle: string;
  resetHardware: string;
  simulateFluctuations: string;

  // Page 3: Edge AI
  edgeTitle: string;
  edgeSubtitle: string;
  avgDailyCarbon: string;
  peakCarbonPoint: string;
  lowestCarbonPoint: string;
  peakCarbonDesc: string;
  lowestCarbonDesc: string;
  aiConversionFunnel: string;
  rawVoltageInput: string;
  moistureInput: string;
  randomForestModel: string;
  outputCarbonTonnage: string;

  // Page 4: Command Hub
  commandTitle: string;
  commandSubtitle: string;
  module1Title: string;
  module1Desc: string;
  module2Title: string;
  module2Desc: string;
  module3Title: string;
  module3Desc: string;

  // Module 1 details
  trackedTonnageLabel: string;
  mintableCreditsLabel: string;
  equivalencyFormula: string;
  grossRevenueValuation: string;
  mintCreditsBtn: string;
  creditsMintedSuccess: string;

  // Module 2 details
  proofStatus: string;
  proofValidated: string;
  groth16HashLabel: string;
  privacyExplanationTitle: string;
  witnessMaskingDesc: string;
  auditorComplianceDesc: string;
  reverifyZkBtn: string;

  // Module 3 details
  earnedBalance: string;
  smartContractFeeLabel: string;
  platformFee: string;
  netPayout: string;
  farmerUpiLabel: string;
  withdrawUpiBtn: string;
  settlementHistoryTitle: string;

  // Page 5: Carbon Report
  carbonReportTitle: string;
  carbonReportSubtitle: string;
  readOutReportBtn: string;
  readingOutReport: string;
  historicalTrendsTitle: string;
  past30Days: string;
  past60Days: string;
  past90Days: string;
  currentStockStatus: string;
  targetDeficitCounterTitle: string;
  targetDeficitDesc: string;
  cumulativeEarningsTitle: string;
  totalCreditsMinted: string;
  totalPayoutsReceived: string;
  upcoming90DayProjection: string;
  askAssistantPlaceholder: string;
  askAssistantBtn: string;
  speakingResponse: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationStrings> = {
  EN: {
    selectLanguage: 'Select Language',
    hearLanguageAgain: 'Hear Announcement Again',
    switchToEnglishQuick: 'Switch to English',
    speakingLanguageNotice: 'Speaking language confirmation...',
    appTitle: 'CarbonSense AI Node 402',
    appSubtitle: 'AI-Powered Sub-Soil Carbon Accounting',
    page1Name: 'Vision Splash',
    page2Name: 'Hardware Grid',
    page3Name: 'Edge AI Engine',
    page4Name: 'Command Hub',
    page5Name: 'Carbon Report',
    page6Name: 'Benchmark Comparison',
    page7Name: 'Walkley-Black Calibration',
    page8Name: 'Lab Testing Method 3D',
    page9Name: 'Satellite Sensing 3D Video',
    page10Name: '3D Sub-Soil Digital Twin',
    labVideoTitle: 'Chemistry Soil Testing Lab - Key Procedural & Financial Limitations',
    labVideoSubtitle: 'Detailed 3D analysis of destructive core extraction, 105°C drying ovens, 20-35 day delays, 35% intermediary cuts, and field vs. sample deviations.',
    labChapter1Title: 'Destructive Core Extraction & Sample Bags (S-0147 to S-0426)',
    labChapter2Title: 'Drying Oven at 105°C & Microbial Destruction',
    labChapter3Title: 'Walkley-Black Chemical Titration Station',
    labChapter4Title: 'Procedural Bottlenecks & High Cost Burden',
    satVideoTitle: 'Satellite Remote Sensing 3D Video & Orbital MRV',
    satVideoSubtitle: 'Spaceborne multispectral optical & SAR microwave radar monitoring coupled with ground-truth sub-soil digital twin.',
    satChapter1Title: 'Orbital Pass & Sun-Synchronous LEO (705 km)',
    satChapter2Title: 'Multispectral VNIR & SWIR Optical Scan',
    satChapter3Title: 'Synthetic Aperture Radar (SAR) Microwave Sensing',
    satChapter4Title: 'Ground-Truth Fusion with 60cm Sub-Soil Probe',
    twinVideoTitle: '3D Sub-Soil Digital Twin & Video Tour',
    twinVideoSubtitle: 'Explore the subterranean bio-electrochemical probe array, soil strata cutaway, and solar IoT telemetry in full 3D cinematic video and interactive WebGL.',
    tabVideoTour: '3D Cinematic Video Tour',
    tab3DWebGL: 'Interactive 3D WebGL Model',
    tabSchematic: 'Ultra-HD 3D Schematics',
    chapter1Title: 'Surface Station & Solar Telemetry',
    chapter2Title: 'Horizon A (0-15cm): Topsoil & Roots',
    chapter3Title: 'Horizon B (15-30cm): Platinum Redox Probe',
    chapter4Title: 'Horizon C (30-60cm): Deep Carbon Sink',
    liveSimulation: 'ACTIVE',
    paused: 'PAUSED',
    voiceAssistant: 'AI Voice Assistant',

    visionBanner: "AI-Powered Sub-Soil Carbon Accounting: Turning Earth's Invisible Data into Farmer Wealth.",
    visionSubtitle: 'Subterranean microbial electron flux tracking, ZK-SNARK encryption, and instant NPCI UPI carbon settlement for Indian agriculture.',
    initializeSystem: 'Initialize System',
    systemInitialized: 'System Active & Unlocked',
    naturalRootSystem: 'Natural Plant Root System (0-30cm Root Zone)',
    digitalLoraMesh: 'Green Digital LoRa Mesh Grid (Subterranean Telemetry)',
    subterraneanMicrobial: 'Active rhizosphere electron transfer (Eh mV)',
    encryptedLoraProtocol: 'ATECC608A encrypted LoRaWAN packet stream',

    hardwareTitle: 'Hardware & Subterranean Gadget Telemetry Grid',
    hardwareSubtitle: 'Live sensor metrics from root-zone Platinum Redox, TDR moisture, ESP32-S3 Edge ML, and encrypted LoRaWAN nodes.',
    resetHardware: 'Reset Hardware Parameters',
    simulateFluctuations: 'Simulating Real-Time Soil Drift',

    edgeTitle: 'Edge AI Sub-Soil Carbon Analysis Engine',
    edgeSubtitle: 'Onboard ESP32-S3 Random Forest ML regression model normalizing raw mV voltage and soil moisture into verified Soil Organic Carbon (SOC) density.',
    avgDailyCarbon: 'Average Daily Carbon Value',
    peakCarbonPoint: 'Peak Carbon Storage Point (2:30 PM)',
    lowestCarbonPoint: 'Lowest Carbon Storage Point (4:00 AM)',
    peakCarbonDesc: 'Maximum subterranean microbial thermal activity & active root exudation.',
    lowestCarbonDesc: 'Dormant nocturnal biological respiration cycle in root zone.',
    aiConversionFunnel: 'Onboard Edge AI Conversion Funnel',
    rawVoltageInput: 'Platinum Redox Voltage (mV)',
    moistureInput: 'TDR Soil Moisture (% VWC)',
    randomForestModel: 'ESP32-S3 Random Forest ML Model',
    outputCarbonTonnage: 'Verified SOC Carbon Tonnage (Tonnes/Ha)',

    commandTitle: 'Interactive Command Hub',
    commandSubtitle: 'Execute carbon credit minting, cryptographic privacy verification, and direct-to-UPI bank settlements.',
    module1Title: 'Module 1 | Carbon Credit Conversion Engine',
    module1Desc: 'Sub-soil Tonnage to Mintable Carbon Credits',
    module2Title: 'Module 2 | ZK-Cryptography Privacy Shield',
    module2Desc: 'Zero-Knowledge Carbon Proof Attestation (Groth16 ZK-SNARK)',
    module3Title: 'Module 3 | Direct-to-UPI Settlement Gateway',
    module3Desc: 'Instant Farmer Wallet and NPCI Settlement',

    trackedTonnageLabel: 'Tracked Sub-soil Tonnage',
    mintableCreditsLabel: 'Mintable Carbon Credits',
    equivalencyFormula: 'Global Formula: 1 Carbon Credit = 1 Tonne of CO2e',
    grossRevenueValuation: 'Gross Credit Revenue Valuation',
    mintCreditsBtn: 'MINT CARBON CREDITS',
    creditsMintedSuccess: 'CREDITS MINTED TO BLOCKCHAIN LEDGER',

    proofStatus: 'Proof Status',
    proofValidated: 'Proof Validated',
    groth16HashLabel: 'Live Cryptographic ZK-SNARK Proof Hash:',
    privacyExplanationTitle: 'How ZK-Cryptography Protects Farmer Privacy:',
    witnessMaskingDesc: 'Converts farmer GPS coordinates and private land survey numbers into hidden witness polynomials.',
    auditorComplianceDesc: 'Corporate ESG buyers (ITC, Tata, Reliance) verify mathematical proof validity on-chain without accessing private yield or location records.',
    reverifyZkBtn: 'RE-VERIFY ZK-PROOF WITH AUDITOR NODES',

    earnedBalance: 'Total Earned Balance',
    smartContractFeeLabel: 'Smart Contract Financial Settlement Ledger:',
    platformFee: 'SIH Carbon Trust Platform Fee (15%)',
    netPayout: 'Net Direct Payout to Farmer UPI',
    farmerUpiLabel: 'Farmer NPCI Registered UPI ID:',
    withdrawUpiBtn: 'WITHDRAW TO UPI',
    settlementHistoryTitle: 'Direct-to-UPI Settlement History Log:',

    carbonReportTitle: 'Comprehensive Carbon Stock & Revenue Report',
    carbonReportSubtitle: '30/60/90-Day subterranean accumulation trends, credit deficit counter, and voice narration.',
    readOutReportBtn: 'Read Out Full Report (Voice)',
    readingOutReport: 'Narrating Report Aloud...',
    historicalTrendsTitle: 'Subterranean Carbon Accumulation Trends',
    past30Days: 'Past 30 Days (+2.10 Tonnes CO2e)',
    past60Days: 'Past 60 Days (+5.80 Tonnes CO2e)',
    past90Days: 'Past 90 Days (+11.40 Tonnes CO2e)',
    currentStockStatus: 'Current Subterranean Carbon Stock Status',
    targetDeficitCounterTitle: 'Credit Target Deficit Counter',
    targetDeficitDesc: 'You need 0.80 Tonnes more carbon to generate your 15th Carbon Credit (₹2,500 value).',
    cumulativeEarningsTitle: 'Cumulative Earnings & Projections',
    totalCreditsMinted: 'Total Credits Minted',
    totalPayoutsReceived: 'Total UPI Payouts Received',
    upcoming90DayProjection: 'Estimated 90-Day Upcoming Revenue Projection',
    askAssistantPlaceholder: 'Ask AI Voice Assistant (e.g. How to increase carbon growth rate this month?)...',
    askAssistantBtn: 'Ask AI',
    speakingResponse: 'Speaking AI Response...',

    // Page 6 Benchmark Dashboard
    benchmarkTitle: 'Benchmark Comparison Dashboard (Legacy vs. Satellite vs. Our Platform)',
    benchmarkSubtitle: 'Side-by-side technical and financial analysis: Legacy Manual Chemistry vs. Satellite Remote Sensing vs. Our Sub-Soil Edge AI Platform.',
    readOutComparisonBtn: 'Read Out Comparison Report',
    readingOutComparison: 'Narrating Benchmark Report Aloud...',
    colFeature: 'Benchmark Feature',
    colLegacy: '🧪 Legacy Manual Lab Chemistry',
    colSatellite: '🛰️ Satellite Remote Sensing (NDVI)',
    colOurPlatform: '⚡ Our Sub-Soil Edge AI Platform',
    costSavingsSliderTitle: 'Simulate Cost Savings Interactive Calculator',
    landAcreageLabel: 'Land Acreage (Acres)',
    labTestingCost: 'Legacy Lab Chemistry Cost',
    satelliteCost: 'Satellite NDVI Sensing Cost',
    ourPlatformCost: 'Our Edge AI Sub-Soil Cost',
    totalMoneySaved: 'Total Money Saved vs. Lab',
    savingsPercentage: 'Net CapEx & OpEx Savings',
    explainRowBtn: 'Explain Metric',
    speakingRow: 'Narrating Metric...',

    // Page 7 Walkley-Black Chemistry Calibration
    walkleyTitle: 'Ground-Truth Calibration via Walkley-Black Chemistry',
    walkleySubtitle: 'Integrating official IPCC & ICAR wet oxidation lab chemistry with continuous ESP32-S3 Edge AI subterranean sensing.',
    readOutWalkleyBtn: 'Read Out Walkley-Black Report',
    readingOutWalkley: 'Narrating Walkley-Black Calibration Report...',
    formulaCardTitle: '🧪 The Walkley-Black Chemical Wet Oxidation Formula',
    calcTitle: '🧮 Interactive Walkley-Black Titration & Carbon Stock Calculator',
    blankTitrationLabel: 'Blank Titration Vol (B, mL)',
    sampleTitrationLabel: 'Soil Sample Titration Vol (S, mL)',
    normalityLabel: 'FeSO4 Normality (N)',
    soilWeightLabel: 'Dry Soil Weight (W, g)',
    bulkDensityLabel: 'Soil Bulk Density (g/cm³)',
    depthLabel: 'Sampling Depth (cm)',
    calculatedSocPercent: 'Calculated Soil Organic Carbon (% SOC)',
    calculatedCarbonStock: 'Total Carbon Stock (Tonnes/Ha)',
    implementationStepsTitle: 'How We Implement Walkley-Black in Our System (4 Steps)',
    step1Title: 'Step 1: Baseline Lab Calibration (Day 0)',
    step1Desc: 'Core soil samples tested in ICAR/TNAU certified labs using wet oxidation titration to establish baseline % SOC.',
    step2Title: 'Step 2: Edge AI Model Regression Training',
    step2Desc: 'Lab-verified Walkley-Black % SOC fed into onboard Random Forest model alongside Platinum Redox (Eh mV), TDR moisture, and temp.',
    step3Title: 'Step 3: Continuous 24/7 Sensor Replacement',
    step3Desc: 'Subterranean Eh sensors calculate daily SOC fluctuations in real-time, eliminating recurring ₹25+ Lakh lab testing costs.',
    step4Title: 'Step 4: Annual Audit Spot-Checks',
    step4Desc: 'Walkley-Black lab re-tests performed once a year as secondary verification for enterprise buyers (ITC, Tata, Reliance).',
    slideBullet1Title: '🧪 Standard Baseline Reference',
    slideBullet1Desc: 'Integrates official IPCC and ICAR wet oxidation Walkley-Black titration as foundational benchmark for soil organic carbon.',
    slideBullet2Title: '🧮 Scientific Calibration Equation',
    slideBullet2Desc: 'Uses % SOC = [(B - S) × N × 0.003 × 100 / W] × 1.33 to map absolute soil carbon percentages during setup.',
    slideBullet3Title: '🧠 Edge AI Model Training',
    slideBullet3Desc: 'Feeds lab-verified Walkley-Black baseline values into ESP32-S3 onboard Random Forest regression model to correlate redox (Eh mV) with true carbon.',
    slideBullet4Title: '📉 Cost & Destruction Reduction',
    slideBullet4Desc: 'Replaces monthly manual core sampling and expensive chemistry re-tests with continuous non-destructive 24/7 sensing.',
    slideBullet5Title: '📜 Verifier Compliance',
    slideBullet5Desc: 'Provides third-party auditors with a hybrid verification system combining ZK-SNARK proofs with annual Walkley-Black spot-checks.',
  },

  TA: {
    selectLanguage: 'மொழியைத் தேர்ந்தெடுக்கவும்',
    hearLanguageAgain: 'அறிவிப்பை மீண்டும் கேளுங்கள்',
    switchToEnglishQuick: 'ஆங்கிலத்திற்கு மாறவும் (Switch to English)',
    speakingLanguageNotice: 'மொழி உறுதிப்படுத்தல் பேசப்படுகிறது...',
    appTitle: 'கார்பன்சென்ஸ் AI முனை 402',
    appSubtitle: 'AI வழிநடத்தும் நிலத்தடி கார்பன் கணக்கீடு',
    page1Name: 'பார்வை ஸ்பிளாஷ்',
    page2Name: 'வன்பொருள் கட்டம்',
    page3Name: 'எட்ஜ் AI இன்ஜின்',
    page4Name: 'கட்டளை மையம்',
    page5Name: 'கார்பன் அறிக்கை',
    page6Name: 'ஒப்பீட்டு டாஷ்போர்டு',
    page7Name: 'வாக்கிளி-பிளாக் அளவீடு',
    page8Name: 'ஆய்வக சோதனை முறை 3D (Lab Testing)',
    page9Name: 'செயற்கைக்கோள் உணர்திறன் 3D (Satellite Sensing)',
    page10Name: '3D சப்-சாயில் மாதிரி (3D Sub-Soil Twin)',
    labVideoTitle: 'வேதியியல் மண் பரிசோதனை ஆய்வகம் - குறைபாடுகள் & தடைகள்',
    labVideoSubtitle: 'மண் சேதம், 105°C உலர்த்தும் அடுப்பு, 20-35 நாட்கள் தாமதம், 35% இடைத்தரகர் கமிஷன் மற்றும் ஆய்வக வேறுபாடுகளின் 3D ஆய்வு.',
    labChapter1Title: 'மண் மாதிரி எடுத்தல் & பைகள் (S-0147 முதல் S-0426 வரை)',
    labChapter2Title: '105°C உலர்த்தும் அடுப்பு & நுண்ணுயிர் அழிவு',
    labChapter3Title: 'வாக்லி-பிளாக் ரசாயன டைட்ரேஷன் பகுதி',
    labChapter4Title: '35% கமிஷன் இழப்பு & அதிக செலவு சுமை',
    satVideoTitle: 'செயற்கைக்கோள் தொலை உணர்வு 3D வீடியோ & விண்வெளி MRV',
    satVideoSubtitle: 'விண்வெளி மல்டிஸ்பெக்ட்ரல் மற்றும் SAR ரேடார் நிலக்கண்காணிப்பு, நிலத்தடி சப்-சாயில் 3D மாதிரியுடன் இணைக்கப்படுகிறது.',
    satChapter1Title: 'விண்கல சுற்றுப்பாதை & சூரிய-ஒத்திசைவு (705 கி.மீ)',
    satChapter2Title: 'மல்டிஸ்பெக்ட்ரல் VNIR & SWIR ஆப்டிகல் ஸ்கேன்',
    satChapter3Title: 'சிந்தெடிக் அப்பர்ச்சர் ரேடார் (SAR) மைக்ரோவேவ் உணர்தல்',
    satChapter4Title: 'நிலத்தடி 60 செ.மீ புரோப் உடன் தரவு ஒருங்கிணைப்பு',
    twinVideoTitle: '3D சப்-சாயில் டிஜிட்டல் ட்வின் & வீடியோ உலா',
    twinVideoSubtitle: 'மண் அடுக்குகள், பிளாட்டினம் பயோ-ரெடாக்ஸ் சென்சார் மற்றும் சோலார் ஐஓடி முனையத்தை 3D சினிமா வீடியோ மற்றும் ஊடாடும் WebGL-இல் ஆராயுங்கள்.',
    tabVideoTour: '3D சினிமா வீடியோ உலா (Video Tour)',
    tab3DWebGL: 'ஊடாடும் 3D WebGL மாதிரி (Interactive)',
    tabSchematic: 'உயர்-துல்லிய 3D கட்டமைப்பு (Schematics)',
    chapter1Title: 'மேற்பரப்பு முனையம் & சோலார் டெலிமெட்ரி',
    chapter2Title: 'ஹொரைசன் A (0-15 செ.மீ): மேல்மண் & வேர்கள்',
    chapter3Title: 'ஹொரைசன் B (15-30 செ.மீ): பிளாட்டினம் ரெடாக்ஸ்',
    chapter4Title: 'ஹொரைசன் C (30-60 செ.மீ): ஆழமான கார்பன் தொட்டி',
    liveSimulation: 'செயலில்',
    paused: 'நிறுத்தப்பட்டது',
    voiceAssistant: 'AI குரல் உதவியாளர்',

    visionBanner: 'AI-இயங்கும் நிலத்தடி கார்பன் கணக்கியல்: பூமியின் கண்ணுக்குத் தெரியாத தரவை விவசாயி செல்வமாக மாற்றுதல்.',
    visionSubtitle: 'இந்திய விவசாயத்திற்கான நிலத்தடி நுண்ணுயிரி எலக்ட்ரான் பாய்வு கண்காணிப்பு மற்றும் உடனடி NPCI UPI கார்பன் தீர்வு.',
    initializeSystem: 'அமைப்பைத் தொடங்கு',
    systemInitialized: 'அமைப்பு செயலில் உள்ளது',
    naturalRootSystem: 'இயற்கை தாவர வேர் அமைப்பு (0-30 செ.மீ)',
    digitalLoraMesh: 'பசுமை டிஜிட்டல் LoRa மெஷ் கட்டம்',
    subterraneanMicrobial: 'செயலில் உள்ள ரைசோஸ்பியர் எலக்ட்ரான் பரிமாற்றம் (Eh mV)',
    encryptedLoraProtocol: 'ATECC608A மறைகுறியாக்கப்பட்ட LoRaWAN தரவு',

    hardwareTitle: 'வன்பொருள் மற்றும் நிலத்தடி சாதன தொலை அளவீட்டு கட்டம்',
    hardwareSubtitle: 'பிளாட்டினம் ரெடாக்ஸ், TDR ஈரப்பதம் மற்றும் ESP32-S3 எட்ஜ் ML முனைகளில் இருந்து நேரடி சென்சார் அளவீடுகள்.',
    resetHardware: 'வன்பொருள் அமைப்புகளை மீட்டமை',
    simulateFluctuations: 'நேரடி மண் நகர்வை உருவகப்படுத்துதல்',

    edgeTitle: 'எட்ஜ் AI நிலத்தடி கார்பன் பகுப்பாய்வு இன்ஜின்',
    edgeSubtitle: 'ESP32-S3 ரேண்டம் ஃபாரஸ்ட் ML மாதிரி மூலம் சரிபார்க்கப்பட்ட மண் கரிம கார்பன் அடர்த்தி.',
    avgDailyCarbon: 'சராசரி தினசரி கார்பன் மதிப்பு',
    peakCarbonPoint: 'அதிகபட்ச கார்பன் சேமிப்பு புள்ளி (பிற்பகல் 2:30)',
    lowestCarbonPoint: 'குறைந்தபட்ச கார்பன் சேமிப்பு புள்ளி (அதிகாலை 4:00)',
    peakCarbonDesc: 'அதிகபட்ச நிலத்தடி நுண்ணுயிரி வெப்பச் செயல்பாடு.',
    lowestCarbonDesc: 'வேர் மண்டலத்தில் இரவு நேர உயிரியல் சுவாசச் சுழற்சி.',
    aiConversionFunnel: 'எட்ஜ் AI மாற்ற புனல்',
    rawVoltageInput: 'பிளாட்டினம் ரெடாக்ஸ் மின்னழுத்தம் (mV)',
    moistureInput: 'TDR மண் ஈரப்பதம் (% VWC)',
    randomForestModel: 'ESP32-S3 ரேண்டம் ஃபாரஸ்ட் ML மாதிரி',
    outputCarbonTonnage: 'சரிபார்க்கப்பட்ட SOC கார்பன் எடைகள் (டன்கள்/ஹெக்டேர்)',

    commandTitle: 'இன்டராக்டிவ் கட்டளை மையம்',
    commandSubtitle: 'கார்பன் கிரெடிட் புதினா, தனியுரிமை சரிபார்ப்பு மற்றும் நேரடி UPI வங்கி தீர்வு.',
    module1Title: 'தொகுதி 1 | கார்பன் கிரெடிட் மாற்ற இன்ஜின்',
    module1Desc: 'நிலத்தடி டன் எடை முதல் விற்கக்கூடிய கார்பன் கிரெடிட்டுகள் வரை',
    module2Title: 'தொகுதி 2 | ZK-கிரிப்டோகிராஃபி தனியுரிமை கேடயம்',
    module2Desc: 'ஜீரோ-நாலெட்ஜ் கார்பன் சான்று அட்டை (Groth16 ZK-SNARK)',
    module3Title: 'தொகுதி 3 | நேரடி UPI தீர்வு கேட்வே',
    module3Desc: 'உடனடி விவசாயி பணப்பை மற்றும் NPCI தீர்வு',

    trackedTonnageLabel: 'கண்காணிக்கப்பட்ட நிலத்தடி டன்னேஜ்',
    mintableCreditsLabel: 'விற்கக்கூடிய கார்பன் கிரெடிட்டுகள்',
    equivalencyFormula: 'உலகளாவிய சூத்திரம்: 1 கார்பன் கிரெடிட் = 1 டன் CO2e',
    grossRevenueValuation: 'மொத்த கிரெடிட் வருவாய் மதிப்பு',
    mintCreditsBtn: 'கார்பன் கிரெடிட்களை உருவாக்கு',
    creditsMintedSuccess: 'பிளாக்செயின் லெட்ஜரில் உருவாக்கப்பட்டது',

    proofStatus: 'சான்று நிலை',
    proofValidated: 'சான்று சரிபார்க்கப்பட்டது',
    groth16HashLabel: 'நேரடி கிரிப்டோகிராஃபிக் ZK-SNARK சான்று ஹேஷ்:',
    privacyExplanationTitle: 'ZK-கிரிப்டோகிராஃபி விவசாயி தனியுரிமையை எவ்வாறு பாதுகாக்கிறது:',
    witnessMaskingDesc: 'விவசாயி GPS ஆயத்தொலைவுகளை மறைக்கப்பட்ட சாட்சி பல்லுறுப்புக்கோவைகளாக மாற்றுகிறது.',
    auditorComplianceDesc: 'கார்ப்பரேட் வாங்குபவர்கள் (ITC, டாடா, ரிலையன்ஸ்) தனிப்பட்ட இருப்பிடப் பதிவுகளை அணுகாமல் சரிபார்க்கிறார்கள்.',
    reverifyZkBtn: 'ZK-சான்றை மீண்டும் சரிபார்க்கவும்',

    earnedBalance: 'மொத்த சம்பாதித்த இருப்பு',
    smartContractFeeLabel: 'ஸ்மார்ட் காண்ட்ராக்ட் நிதித் தீர்வு லெட்ஜர்:',
    platformFee: 'SIH கார்பன் டிரஸ்ட் தளக் கட்டணம் (15%)',
    netPayout: 'விவசாயி UPIக்கு நிகர நேரடி கட்டணம்',
    farmerUpiLabel: 'விவசாயி பதிவுசெய்த UPI ஐடி:',
    withdrawUpiBtn: 'UPIக்கு திரும்பப் பெறுங்கள்',
    settlementHistoryTitle: 'நேரடி UPI தீர்வு வரலாற்று பதிவு:',

    carbonReportTitle: 'விரிவான கார்பன் இருப்பு மற்றும் வருவாய் அறிக்கை',
    carbonReportSubtitle: '30/60/90-நாள் நிலத்தடி குவிப்பு போக்குகள் மற்றும் குரல் அறிக்கை.',
    readOutReportBtn: 'முழு அறிக்கையையும் உரக்கப் படியுங்கள் (குரல்)',
    readingOutReport: 'அறிக்கையை குரலில் விவரிக்கிறது...',
    historicalTrendsTitle: 'நிலத்தடி கார்பன் குவிப்பு போக்குகள்',
    past30Days: 'கடந்த 30 நாட்கள் (+2.10 டன்கள் CO2e)',
    past60Days: 'கடந்த 60 நாட்கள் (+5.80 டன்கள் CO2e)',
    past90Days: 'கடந்த 90 நாட்கள் (+11.40 டன்கள் CO2e)',
    currentStockStatus: 'தற்போதைய நிலத்தடி கார்பன் இருப்பு நிலை',
    targetDeficitCounterTitle: 'கிரெடிட் இலக்கு பற்றாக்குறை கவுண்டர்',
    targetDeficitDesc: 'உங்கள் 15வது கார்பன் கிரெடிட்டை (₹2,500 மதிப்பு) பெற இன்னும் 0.80 டன்கள் கார்பன் தேவை.',
    cumulativeEarningsTitle: 'மொத்த வருவாய் & கணிப்புகள்',
    totalCreditsMinted: 'உருவாக்கப்பட்ட மொத்த கிரெடிட்டுகள்',
    totalPayoutsReceived: 'பெறப்பட்ட மொத்த UPI கொடுப்பனவுகள்',
    upcoming90DayProjection: 'அடுத்த 90 நாட்களுக்கான எதிர்பார்க்கப்படும் வருவாய்',
    askAssistantPlaceholder: 'AI குரல் உதவியாளரிடம் கேளுங்கள் (எ.கா. இந்த மாதம் கார்பன் வளர்ச்சியை அதிகரிப்பது எப்படி?)...',
    askAssistantBtn: 'கேளுங்கள்',
    speakingResponse: 'பதிலைப் பேசுகிறது...',

    // Page 6 Benchmark Dashboard
    benchmarkTitle: 'பெஞ்ச்மார்க் ஒப்பீட்டு டாஷ்போர்டு (பாரம்பரியம் vs செயற்கைக்கோள் vs எங்கள் தளம்)',
    benchmarkSubtitle: 'பாரம்பரிய ஆய்வக முறை மற்றும் செயற்கைக்கோள் தரவுகளுக்கு எதிராக எங்கள் தளத்தின் ஒப்பீட்டு பகுப்பாய்வு.',
    readOutComparisonBtn: 'ஒப்பீட்டு அறிக்கையை வாசிக்கவும்',
    readingOutComparison: 'ஒப்பீட்டு அறிக்கை குரலில் வாசிக்கப்படுகிறது...',
    colFeature: 'ஒப்பீட்டு அம்சம்',
    colLegacy: '🧪 பாரம்பரிய கையேடு ஆய்வக வேதியியல்',
    colSatellite: '🛰️ செயற்கைக்கோள் தூர உணர்வு (NDVI)',
    colOurPlatform: '⚡ எங்கள் நிலத்தடி எட்ஜ் AI தளம்',
    costSavingsSliderTitle: 'செலவு சேமிப்பு உருவகப்படுத்துதல் கால்குலேட்டர்',
    landAcreageLabel: 'நிலப்பரப்பு (ஏக்கர்)',
    labTestingCost: 'பாரம்பரிய ஆய்வக செலவு',
    satelliteCost: 'செயற்கைக்கோள் NDVI கட்டணம்',
    ourPlatformCost: 'எங்கள் எட்ஜ் AI தள செலவு',
    totalMoneySaved: 'மொத்த சேமிக்கப்பட்ட பணம்',
    savingsPercentage: 'நிகர சேமிப்பு சதவீதம்',
    explainRowBtn: 'விளக்கவும்',
    speakingRow: 'விளக்குகிறது...',

    // Page 7 Walkley-Black Chemistry Calibration
    walkleyTitle: 'வாக்கிளி-பிளாக் வேதியியல் மூலம் நிலத்தடி கார்பன் அளவுத்திருத்தம்',
    walkleySubtitle: 'அதிகாரப்பூர்வ IPCC & ICAR ஆய்வக சோதனையை எங்கள் நிலத்தடி எட்ஜ் AI தளத்துடன் இணைக்கிறது.',
    readOutWalkleyBtn: 'வாக்கிளி-பிளாக் அறிக்கையை வாசிக்கவும்',
    readingOutWalkley: 'அறிக்கை குரலில் வாசிக்கப்படுகிறது...',
    formulaCardTitle: '🧪 வாக்கிளி-பிளாக் வேதியியல் ஆக்சிஜனேற்ற சூத்திரம்',
    calcTitle: '🧮 வாக்கிளி-பிளாக் டைட்ரேஷன் & கார்பன் இருப்பு கால்குலேட்டர்',
    blankTitrationLabel: 'பிளாங்க் டைட்ரேஷன் அளவு (B, mL)',
    sampleTitrationLabel: 'மண் மாதிரி டைட்ரேஷன் அளவு (S, mL)',
    normalityLabel: 'FeSO4 நார்மாலிட்டி (N)',
    soilWeightLabel: 'உலர்ந்த மண் எடை (W, g)',
    bulkDensityLabel: 'மண்ணின் அடர்த்தி (g/cm³)',
    depthLabel: 'மாதிரி ஆழம் (cm)',
    calculatedSocPercent: 'கணக்கிடப்பட்ட மண் கரிம கார்பன் (% SOC)',
    calculatedCarbonStock: 'மொத்த கார்பன் இருப்பு (டன்கள்/ஹெக்டேர்)',
    implementationStepsTitle: 'வாக்கிளி-பிளாக் முறையை நாங்கள் எவ்வாறு செயல்படுத்துகிறோம் (4 படிகள்)',
    step1Title: 'படி 1: தொடக்க ஆய்வக அளவீடு (நாள் 0)',
    step1Desc: 'ICAR/TNAU சான்றளிக்கப்பட்ட ஆய்வகங்களில் மண் மாதிரிகள் சோதனை செய்யப்பட்டு அடிப்படை % SOC நிர்ணயிக்கப்படுகிறது.',
    step2Title: 'படி 2: எட்ஜ் AI மாதிரி பயிற்சி',
    step2Desc: 'ஆய்வகத்தில் சரிபார்க்கப்பட்ட % SOC மதிப்பு ரேண்டம் ஃபாரஸ்ட் AI மாதிரிக்கு வழங்கப்படுகிறது.',
    step3Title: 'படி 3: 24/7 தொடர்ச்சியான சென்சார் பயன்பாடு',
    step3Desc: 'நிலத்தடி சென்சார்கள் 24/7 நேரலையில் கார்பனை அளவிடுகின்றன, ₹25+ லட்சம் ஆய்வக செலவை மிச்சப்படுத்துகின்றன.',
    step4Title: 'படி 4: ஆண்டு தணிக்கை சரிபார்ப்பு',
    step4Desc: 'கார்ப்பரேட் வாங்குபவர்களுக்காக (ITC, டாடா) ஆண்டுக்கு ஒருமுறை ஆய்வக மறுபரிசீலனை செய்யப்படுகிறது.',
    slideBullet1Title: '🧪 அதிகாரப்பூர்வ தரநிலை குறிப்பு',
    slideBullet1Desc: 'IPCC மற்றும் ICAR வெட் ஆக்சிடேஷன் வாக்கிளி-பிளாக் டைட்ரேஷன் முறையை அடிப்படையாகக் கொண்டுள்ளது.',
    slideBullet2Title: '🧮 அறிவியல் அளவீட்டு சமன்பாடு',
    slideBullet2Desc: '% SOC = [(B - S) × N × 0.003 × 100 / W] × 1.33 சூத்திரத்தைப் பயன்படுத்தி துல்லியமாக கணக்கிடுகிறது.',
    slideBullet3Title: '🧠 எட்ஜ் AI மாதிரி பயிற்சி',
    slideBullet3Desc: 'ஆய்வக மதிப்புகளை ESP32-S3 ரேண்டம் ஃபாரஸ்ட் ML மாதிரியில் உள்ளீடு செய்து ரெடாக்ஸ் மின்சாரத்தை கார்பனுடன் இணைக்கிறது.',
    slideBullet4Title: '📉 செலவு & சேத குறைப்பு',
    slideBullet4Desc: 'மாதாந்திர மண் எடுப்பு மற்றும் விலையுயர்ந்த ஆய்வக சோதனைகளுக்கு பதிலாக தொடர்ச்சியான 24/7 சென்சார் கண்காணிப்பு.',
    slideBullet5Title: '📜 தணிக்கையாளர் இணக்கம்',
    slideBullet5Desc: 'ZK-SNARK சான்றுகள் மற்றும் ஆண்டு ஆய்வக சோதனைகளை இணைக்கும் கலப்பின சரிபார்ப்பு முறை.',
  },

  HI: {
    selectLanguage: 'भाषा चुनें',
    hearLanguageAgain: 'घोषणा फिर से सुनें',
    switchToEnglishQuick: 'अंग्रेजी में बदलें (Switch to English)',
    speakingLanguageNotice: 'भाषा पुष्टि बोली जा रही है...',
    appTitle: 'कार्बनसेंस AI नोड 402',
    appSubtitle: 'AI-संचालित उप-मृदा कार्बन लेखांकन',
    page1Name: 'विज़न स्प्लैश',
    page2Name: 'हार्डवेयर ग्रिड',
    page3Name: 'एज AI इंजन',
    page4Name: 'कमांड हब',
    page5Name: 'कार्बन रिपोर्ट',
    page6Name: 'तुलनात्मक डैशबोर्ड',
    page7Name: 'वाकले-ब्लैक अंशांकन',
    page8Name: 'प्रयोगशाला परीक्षण विधि 3D (Lab Testing)',
    page9Name: 'उपग्रह संवेदन 3D वीडियो (Satellite Sensing)',
    page10Name: '3D उप-मृदा डिजिटल ट्विन',
    labVideoTitle: 'रसायन मिट्टी परीक्षण प्रयोगशाला - प्रक्रियात्मक और वित्तीय सीमाएं',
    labVideoSubtitle: 'मिट्टी के नमूनों की बर्बादी, 105°C ड्रायिंग ओवन, 20-35 दिनों की देरी, 35% बिचौलिया कटौती और फील्ड बनाम लैब विचलन का 3D विश्लेषण।',
    labChapter1Title: 'विनाशकारी मिट्टी नमूनाकरण और बैग (S-0147 से S-0426)',
    labChapter2Title: '105°C ड्रायिंग ओवन और सूक्ष्मजीव विनाश',
    labChapter3Title: 'वाकले-ब्लैक रासायनिक अनुमापन स्टेशन',
    labChapter4Title: '35% कटौती और अत्यधिक उपकरण खर्च',
    satVideoTitle: 'उपग्रह रिमोट सेंसिंग 3D वीडियो और कक्षीय MRV',
    satVideoSubtitle: 'अंतरिक्ष-आधारित मल्टीस्पेक्ट्रल और SAR माइक्रोवेव रडार निगरानी को भूमिगत उप-मृदा डिजिटल ट्विन के साथ जोड़ा गया।',
    satChapter1Title: 'कक्षीय पास और सूर्य-तुल्यकालिक LEO (705 किमी)',
    satChapter2Title: 'मल्टीस्पेक्ट्रल VNIR और SWIR ऑप्टिकल स्कैन',
    satChapter3Title: 'सिंथेटिक एपर्चर रडार (SAR) माइक्रोवेव सेंसिंग',
    satChapter4Title: '60 सेमी उप-मृदा जांच के साथ ग्राउंड-ट्रुथ संलयन',
    twinVideoTitle: '3D उप-मृदा डिजिटल ट्विन और वीडियो टूर',
    twinVideoSubtitle: 'उप-मृदा परतों, प्लेटिनम बायो-रेडॉक्स सेंसर और सौर IoT टेलीमेट्री को 3D सिनेमाई वीडियो और इंटरैक्टिव WebGL में देखें।',
    tabVideoTour: '3D सिनेमाई वीडियो टूर',
    tab3DWebGL: 'इंटरैक्टिव 3D WebGL मॉडल',
    tabSchematic: 'अल्ट्रा-एचडी 3D आरेख',
    chapter1Title: 'सतही स्टेशन और सौर टेलीमेट्री',
    chapter2Title: 'हॉराइजोन A (0-15 सेमी): ऊपरी मिट्टी और जड़ें',
    chapter3Title: 'हॉराइजोन B (15-30 सेमी): प्लेटिनम रेडॉक्स जांच',
    chapter4Title: 'हॉराइजोन C (30-60 सेमी): गहरा कार्बन सिंक',
    liveSimulation: 'सक्रिय',
    paused: 'रुका हुआ',
    voiceAssistant: 'AI वॉयस असिस्टेंट',

    visionBanner: 'AI-संचालित उप-मृदा कार्बन लेखांकन: पृथ्वी के अदृश्य डेटा को किसान की संपत्ति में बदलना।',
    visionSubtitle: 'भारतीय कृषि के लिए भूमिगत सूक्ष्मजीव इलेक्ट्रॉन प्रवाह ट्रैकिंग, ZK-SNARK एनक्रिप्शन और तत्काल NPCI UPI भुगतान।',
    initializeSystem: 'सिस्टम प्रारंभ करें',
    systemInitialized: 'सिस्टम सक्रिय और अनलॉक',
    naturalRootSystem: 'प्राकृतिक पौधे की जड़ प्रणाली (0-30 सेमी)',
    digitalLoraMesh: 'ग्रीन डिजिटल LoRa मेश ग्रिड',
    subterraneanMicrobial: 'सक्रिय राइज़ोस्फीयर इलेक्ट्रॉन ट्रांसफर (Eh mV)',
    encryptedLoraProtocol: 'ATECC608A एनक्रिप्टेड LoRaWAN डेटा स्ट्रीम',

    hardwareTitle: 'हार्डवेयर और भूमिगत उपकरण टेलीमेट्री ग्रिड',
    hardwareSubtitle: 'रूट-ज़ोन प्लेटिनम रेडॉक्स, TDR नमी और ESP32-S3 एज ML नोड्स से लाइव सेंसर मेट्रिक्स।',
    resetHardware: 'हार्डवेयर रीसेट करें',
    simulateFluctuations: 'रीयल-टाइम मिट्टी बहाव अनुकरण',

    edgeTitle: 'एज AI उप-मृदा कार्बन विश्लेषण इंजन',
    edgeSubtitle: 'ESP32-S3 रैंडम फ़ॉरेस्ट ML मॉडल द्वारा सत्यापित सॉइल ऑर्गेनिक कार्बन (SOC) घनत्व।',
    avgDailyCarbon: 'औसत दैनिक कार्बन मान',
    peakCarbonPoint: 'उच्चतम कार्बन भंडारण बिंदु (दोपहर 2:30 बजे)',
    lowestCarbonPoint: 'न्यूनतम कार्बन भंडारण बिंदु (सुबह 4:00 बजे)',
    peakCarbonDesc: 'अधिकतम भूमिगत सूक्ष्मजीव तापीय गतिविधि।',
    lowestCarbonDesc: 'जड़ क्षेत्र में रात की जैविक श्वसन प्रक्रिया।',
    aiConversionFunnel: 'एज AI परिवर्तन फ़नल',
    rawVoltageInput: 'प्लेटिनम रेडॉक्स वोल्टेज (mV)',
    moistureInput: 'TDR मृदा नमी (% VWC)',
    randomForestModel: 'ESP32-S3 रैंडम फ़ॉरेस्ट ML मॉडल',
    outputCarbonTonnage: 'सत्यापित SOC कार्बन वजन (टन/हेक्टेयर)',

    commandTitle: 'इंटरएक्टिव कमांड हब',
    commandSubtitle: 'कार्बन क्रेडिट निर्माण, गोपनीयता सत्यापन और सीधा UPI बैंक भुगतान।',
    module1Title: 'मॉड्यूल 1 | कार्बन क्रेडिट रूपांतरण इंजन',
    module1Desc: 'उप-मृदा टन वजन से विक्रेय कार्बन क्रेडिट तक',
    module2Title: 'मॉड्यूल 2 | ZK-क्रिप्टोग्राफी गोपनीयता शील्ड',
    module2Desc: 'ज़ीरो-नॉलेज कार्बन प्रमाण सत्यापन (Groth16 ZK-SNARK)',
    module3Title: 'मॉड्यूल 3 | डायरेक्ट-टू-UPI सेटलमेंट गेटवे',
    module3Desc: 'तत्काल किसान वॉलेट और NPCI सेटलमेंट',

    trackedTonnageLabel: 'ट्रैक किया गया उप-मृदा वजन',
    mintableCreditsLabel: 'मिंटेबल कार्बन क्रेडिट',
    equivalencyFormula: 'वैश्विक सूत्र: 1 कार्बन क्रेडिट = 1 टन CO2e',
    grossRevenueValuation: 'सकल क्रेडिट राजस्व मूल्य',
    mintCreditsBtn: 'कार्बन क्रेडिट बनाएं',
    creditsMintedSuccess: 'ब्लॉकचेन लेजर में क्रेडिट बनाए गए',

    proofStatus: 'प्रमाण स्थिति',
    proofValidated: 'प्रमाण सत्यापित',
    groth16HashLabel: 'लाइव क्रिप्टोग्राफिक ZK-SNARK प्रमाण हैश:',
    privacyExplanationTitle: 'ZK-क्रिप्टोग्राफी किसान की गोपनीयता की रक्षा कैसे करती है:',
    witnessMaskingDesc: 'किसान के GPS निर्देशांकों को छिपाए गए गुप्त बहुपदों में बदलता है।',
    auditorComplianceDesc: 'कॉर्पोरेट खरीदार (ITC, टाटा, रिलायंस) निजी स्थान रिकॉर्ड देखे बिना ऑन-चेन सत्यापन करते हैं।',
    reverifyZkBtn: 'ZK-प्रमाण की पुनः जाँच करें',

    earnedBalance: 'कुल अर्जित शेष राशि',
    smartContractFeeLabel: 'स्मार्ट कॉन्ट्रैक्ट वित्तीय निपटान लेजर:',
    platformFee: 'SIH कार्बन ट्रस्ट प्लेटफॉर्म शुल्क (15%)',
    netPayout: 'किसान UPI में शुद्ध सीधा भुगतान',
    farmerUpiLabel: 'किसान पंजीकृत UPI आईडी:',
    withdrawUpiBtn: 'UPI में निकालें',
    settlementHistoryTitle: 'डायरेक्ट-टू-UPI सेटलमेंट इतिहास लॉग:',

    carbonReportTitle: 'व्यापक कार्बन स्टॉक और राजस्व रिपोर्ट',
    carbonReportSubtitle: '30/60/90-दिवसीय भूमिगत संचय रुझान और वॉयस रिपोर्ट।',
    readOutReportBtn: 'पूरी रिपोर्ट पढ़कर सुनाएं (वॉयस)',
    readingOutReport: 'रिपोर्ट पढ़कर सुनाया जा रहा है...',
    historicalTrendsTitle: 'भूमिगत कार्बन संचय रुझान',
    past30Days: 'पिछले 30 दिन (+2.10 टन CO2e)',
    past60Days: 'पिछले 60 दिन (+5.80 टन CO2e)',
    past90Days: 'पिछले 90 दिन (+11.40 टन CO2e)',
    currentStockStatus: 'वर्तमान भूमिगत कार्बन स्टॉक स्थिति',
    targetDeficitCounterTitle: 'क्रेडिट लक्ष्य घाटा काउंटर',
    targetDeficitDesc: 'अपना 15वां कार्बन क्रेडिट (₹2,500 मूल्य) अनलॉक करने के लिए आपको 0.80 टन और कार्बन की आवश्यकता है।',
    cumulativeEarningsTitle: 'संचयी कमाई और अनुमान',
    totalCreditsMinted: 'कुल मिंट किए गए क्रेडिट',
    totalPayoutsReceived: 'प्राप्त कुल UPI भुगतान',
    upcoming90DayProjection: 'अनुमानित 90-दिवसीय आगामी राजस्व',
    askAssistantPlaceholder: 'AI वॉयस असिस्टेंट से पूछें (उदा. इस महीने कार्बन वृद्धि दर कैसे बढ़ाएं?)...',
    askAssistantBtn: 'पूछें',
    speakingResponse: 'उत्तर बोल रहा है...',

    // Page 6 Benchmark Dashboard
    benchmarkTitle: 'बेंचमार्क तुलनात्मक डैशबोर्ड (पारंपरिक vs सैटेलाइट vs हमारा प्लेटफॉर्म)',
    benchmarkSubtitle: 'पारंपरिक प्रयोगशाला रसायन विज्ञान और सैटेलाइट रिमोट सेंसिंग के साथ हमारे प्लेटफॉर्म की बिंदुवार तुलना।',
    readOutComparisonBtn: 'तुलना रिपोर्ट पढ़कर सुनाएं',
    readingOutComparison: 'तुलना रिपोर्ट पढ़ी जा रही है...',
    colFeature: 'बेंचमार्क सुविधा',
    colLegacy: '🧪 पारंपरिक मैनुअल लैब रसायन विज्ञान',
    colSatellite: '🛰️ सैटेलाइट रिमोट सेंसिंग (NDVI)',
    colOurPlatform: '⚡ हमारा उप-मृदा एज AI प्लेटफॉर्म',
    costSavingsSliderTitle: 'लागत बचत सिमुलेशन कैलकुलेटर',
    landAcreageLabel: 'भूमि एकड़ (Acres)',
    labTestingCost: 'पारंपरिक लैब लागत',
    satelliteCost: 'सैटेलाइट NDVI शुल्क',
    ourPlatformCost: 'हमारी एज AI प्लेटफॉर्म लागत',
    totalMoneySaved: 'कुल बचाई गई राशि',
    savingsPercentage: 'शुद्ध बचत प्रतिशत',
    explainRowBtn: 'वर्णन करें',
    speakingRow: 'वर्णन कर रहा है...',

    // Page 7 Walkley-Black Chemistry Calibration
    walkleyTitle: 'वाकले-ब्लैक रसायन विज्ञान के माध्यम से आधारभूत अंशांकन',
    walkleySubtitle: 'आधिकारिक IPCC और ICAR प्रयोगशाला गीली ऑक्सीकरण विधि को हमारे उप-मृदा एज AI सेंसर के साथ जोड़ना।',
    readOutWalkleyBtn: 'वाकले-ब्लैक रिपोर्ट पढ़कर सुनाएं',
    readingOutWalkley: 'वाकले-ब्लैक रिपोर्ट पढ़ी जा रही है...',
    formulaCardTitle: '🧪 वाकले-ब्लैक रासायनिक गीला ऑक्सीकरण सूत्र',
    calcTitle: '🧮 इंटरएक्टिव वाकले-ब्लैक अनुमापन और कार्बन स्टॉक कैलकुलेटर',
    blankTitrationLabel: 'ब्लैंक टाइट्रेशन वॉल्यूम (B, mL)',
    sampleTitrationLabel: 'मिट्टी का नमूना टाइट्रेशन वॉल्यूम (S, mL)',
    normalityLabel: 'FeSO4 नॉर्मैलिटी (N)',
    soilWeightLabel: 'शुष्क मृदा भार (W, g)',
    bulkDensityLabel: 'मृदा बल्क घनत्व (g/cm³)',
    depthLabel: 'नमूना गहराई (cm)',
    calculatedSocPercent: 'गणना की गई कार्बन प्रतिशत (% SOC)',
    calculatedCarbonStock: 'कुल कार्बन स्टॉक (टन/हेक्टेयर)',
    implementationStepsTitle: 'हम अपने सिस्टम में वाकले-ब्लैक को कैसे लागू करते हैं (4 चरण)',
    step1Title: 'चरण 1: बेसलाइन लैब कैलिब्रेशन (दिन 0)',
    step1Desc: 'ICAR प्रमाणित प्रयोगशालाओं में वाकले-ब्लैक विधि द्वारा % SOC निर्धारित किया जाता है।',
    step2Title: 'चरण 2: एज AI मॉडल प्रशिक्षण',
    step2Desc: 'सत्यापित लैब % SOC को प्लेटिनम रेडॉक्स (Eh mV) और नमी के साथ रैंडम फ़ॉरेस्ट ML मॉडल में फीड किया जाता है।',
    step3Title: 'चरण 3: निरंतर 24/7 सेंसर प्रतिस्थापन',
    step3Desc: 'भूमिगत Eh सेंसर रीयल-टाइम में दैनिक कार्बन भिन्नता की गणना करते हैं, जिससे ₹25+ लाख लैब लागत बचती है।',
    step4Title: 'चरण 4: वार्षिक ऑडिट स्थान-जांच',
    step4Desc: 'कॉर्पोरेट खरीदारों के लिए वर्ष में केवल एक बार प्रयोगशाला परीक्षण किया जाता है।',
    slideBullet1Title: '🧪 मानक संदर्भ आधार',
    slideBullet1Desc: 'आधिकारिक IPCC और ICAR वाकले-ब्लैक गीले ऑक्सीकरण अनुमापन विधि को आधार के रूप में एकीकृत करता है।',
    slideBullet2Title: '🧮 वैज्ञानिक अंशांकन समीकरण',
    slideBullet2Desc: '% SOC = [(B - S) × N × 0.003 × 100 / W] × 1.33 सूत्र द्वारा मिट्टी के कार्बन का सटीक निर्धारण।',
    slideBullet3Title: '🧠 एज AI मॉडल प्रशिक्षण',
    slideBullet3Desc: 'लैब-सत्यापित मानों को ESP32-S3 रैंडम फ़ॉरेस्ट ML में डालकर रेडॉक्स पोटेंशियल (Eh mV) को कार्बन से जोड़ता है।',
    slideBullet4Title: '📉 लागत और विनाश में कमी',
    slideBullet4Desc: 'मासिक मिट्टी के नमूनों को निरंतर गैर-विनाशकारी 24/7 सेंसर निगरानी से बदलता है।',
    slideBullet5Title: '📜 सत्यापनकर्ता अनुपालन',
    slideBullet5Desc: 'ZK-SNARK प्रमाणों और वार्षिक प्रयोगशाला परीक्षणों को मिलाकर ऑडिटरों के लिए हाइब्रिड सत्यापन प्रणाली।',
  },

  TE: {
    selectLanguage: 'భాషను ఎంచుకోండి',
    hearLanguageAgain: 'ప్రకటనను మళ్లీ వినండి',
    switchToEnglishQuick: 'ఇంగ్లీషుకు మారండి (Switch to English)',
    speakingLanguageNotice: 'భాష నిర్ధారణ మాట్లాడబడుతోంది...',
    appTitle: 'కార్బన్‌సెన్స్ AI నోడ్ 402',
    appSubtitle: 'AI-ఆధారిత భూగర్భ కార్బన్ లెక్కింపు',
    page1Name: 'విజన్ స్ప్లాష్',
    page2Name: 'హార్డ్‌వేర్ గ్రిడ్',
    page3Name: 'ఎడ్జ్ AI ఇంజిన్',
    page4Name: 'కమాండ్ హబ్',
    page5Name: 'కార్బన్ నివేదిక',
    page6Name: 'పోలిక డాష్‌బోర్డ్',
    page7Name: 'వాక్లీ-బ్లాక్ కాలిబ్రేషన్',
    page8Name: 'ల్యాబ్ టెస్టింగ్ విధానం 3D',
    page9Name: 'శాటిలైట్ సెన్సింగ్ 3D వీడియో',
    page10Name: '3D సబ్-సాయిల్ డిజిటల్ ట్విన్',
    labVideoTitle: 'కెమిస్ట్రీ సాయిల్ టెస్టింగ్ ల్యాబ్ - లోపాలు & ఆర్థిక పరిమితులు',
    labVideoSubtitle: 'మట్టి నమూనాల నష్టం, 105°C డ్రైయింగ్ ఓవెన్, 20-35 రోజుల ఆలస్యం, 35% దళారీ కమీషన్ మరియు ఫీల్డ్ vs ల్యాబ్ వ్యత్యాసాల 3D విశ్లేషణ.',
    labChapter1Title: 'మట్టి నమూనా సేకరణ & బ్యాగులు (S-0147 నుండి S-0426)',
    labChapter2Title: '105°C డ్రైయింగ్ ఓవెన్ & సూక్ష్మజీవుల నాశనం',
    labChapter3Title: 'వాక్లీ-బ్లాక్ కెమికల్ టైట్రేషన్ స్టేషన్',
    labChapter4Title: '35% కమీషన్ నష్టం & అధిక పరికరాల ఖర్చు',
    satVideoTitle: 'శాటిలైట్ రిమోట్ సెన్సింగ్ 3D వీడియో & ఆర్బిటల్ MRV',
    satVideoSubtitle: 'అంతరిక్ష ఆధారిత మల్టీస్పెక్ట్రల్ మరియు SAR రాడార్ పర్యవేక్షణ భూగర్భ సబ్-సాయిల్ డిజిటల్ ట్విన్‌తో అనుసంధానించబడింది.',
    satChapter1Title: 'ఆర్బిటల్ పాస్ & సన్-సింక్రోనస్ LEO (705 కి.మీ)',
    satChapter2Title: 'మల్టీస్పెక్ట్రల్ VNIR & SWIR ఆప్టికల్ స్కాన్',
    satChapter3Title: 'సింథటిక్ ఎపర్చర్ రాడార్ (SAR) మైక్రోవేవ్ సెన్సింగ్',
    satChapter4Title: '60 సెం.మీ సబ్-సాయిల్ ప్రోబ్‌తో గ్రౌండ్-ట్రూత్ ఫ్యూజన్',
    twinVideoTitle: '3D సబ్-సాయిల్ డిజిటల్ ట్విన్ & వీడియో టూర్',
    twinVideoSubtitle: 'భూగర్భ నేల పొరలు, ప్లాటినం బయో-రెడాక్స్ సెన్సార్ మరియు సౌర IoT టెలిమెట్రీని 3D సినిమాటిక్ వీడియో మరియు ఇంటరాక్టివ్ WebGLలో అన్వేషించండి.',
    tabVideoTour: '3D సినిమాటిక్ వీడియో టూర్',
    tab3DWebGL: 'ఇంటరాక్టివ్ 3D WebGL మోడల్',
    tabSchematic: 'అల్ట్రా-HD 3D స్కీమాటిక్స్',
    chapter1Title: 'ఉపరితల స్టేషన్ & సౌర టెలిమెట్రీ',
    chapter2Title: 'హోరిజోన్ A (0-15 సెం.మీ): ఎగువ నేల & వేర్లు',
    chapter3Title: 'హోరిజోన్ B (15-30 సెం.మీ): ప్లాటినం రెడాక్స్ ప్రోబ్',
    chapter4Title: 'హోరిజోన్ C (30-60 సెం.మీ): లోతైన కార్బన్ సింక్',
    liveSimulation: 'యాక్టివ్',
    paused: 'ఆపివేయబడింది',
    voiceAssistant: 'AI వాయిస్ అసిస్టెంట్',

    visionBanner: 'AI-ఆధారిత భూగర్భ కార్బన్ లెక్కింపు: భూమి యొక్క అదృశ్య డేటాను రైతు సంపదగా మార్చడం.',
    visionSubtitle: 'భారతీయ వ్యవసాయం కోసం భూగర్భ మైక్రోబియల్ ఎలక్ట్రాన్ రవాణా ట్రాకింగ్ మరియు తక్షణ NPCI UPI చెల్లింపులు.',
    initializeSystem: 'సిస్టమ్‌ను ప్రారంభించండి',
    systemInitialized: 'సిస్టమ్ యాక్టివ్‌గా ఉంది',
    naturalRootSystem: 'సహజ మొక్కల వేరు వ్యవస్థ (0-30 సెం.మీ)',
    digitalLoraMesh: 'గ్రీన్ డిజిటల్ LoRa మెష్ గ్రిడ్',
    subterraneanMicrobial: 'యాక్టివ్ రైజోస్పియర్ ఎలక్ట్రాన్ బదిలీ (Eh mV)',
    encryptedLoraProtocol: 'ATECC608A ఎన్‌క్రిప్టెడ్ LoRaWAN డేటా',

    hardwareTitle: 'హార్డ్‌వేర్ & భూగర్భ పరికరాల టెలిమెట్రీ గ్రిడ్',
    hardwareSubtitle: 'ప్లాటినం రెడాక్స్, TDR తేమ మరియు ESP32-S3 ఎడ్జ్ ML నుండి లైవ్ సెన్సార్ డేటా.',
    resetHardware: 'హార్డ్‌వేర్‌ను రీసెట్ చేయండి',
    simulateFluctuations: 'రియల్-టైమ్ మట్టి మార్పుల అనుకరణ',

    edgeTitle: 'ఎడ్జ్ AI భూగర్భ కార్బన్ విశ్లేషణ ఇంజిన్',
    edgeSubtitle: 'ESP32-S3 రాండమ్ ఫారెస్ట్ ML మోడల్ ద్వారా నిరూపించబడిన కార్బన్ సాంద్రత.',
    avgDailyCarbon: 'సగటు రోజువారీ కార్బన్ విలువ',
    peakCarbonPoint: 'అత్యధిక కార్బన్ నిల్వ సమయం (మధ్యాహ్నం 2:30)',
    lowestCarbonPoint: 'అతి తక్కువ కార్బన్ నిల్వ సమయం (తెల్లవారుజామున 4:00)',
    peakCarbonDesc: 'గరిష్ట భూగర్భ మైక్రోబియల్ ఉష్ణ కార్యాచరణ.',
    lowestCarbonDesc: 'వేరు ప్రాంతంలో రాత్రిపూట జీవ శ్వాసక్రియ చక్రం.',
    aiConversionFunnel: 'ఎడ్జ్ AI పరివర్తన ఫన్నెల్',
    rawVoltageInput: 'ప్లాటినం రెడాక్స్ వోల్టేజ్ (mV)',
    moistureInput: 'TDR మట్టి తేమ (% VWC)',
    randomForestModel: 'ESP32-S3 రాండమ్ ఫారెస్ట్ ML మోడల్',
    outputCarbonTonnage: 'నిరూపించబడిన SOC కార్బన్ బరువు (టన్నులు/హెక్టార్)',

    commandTitle: 'ఇంటరాక్టివ్ కమాండ్ హబ్',
    commandSubtitle: 'కార్బన్ క్రెడిట్ మింటింగ్, గోప్యతా తనిఖీ మరియు ప్రత్యక్ష UPI చెల్లింపు.',
    module1Title: 'మాడ్యూల్ 1 | కార్బన్ క్రెడిట్ పరివర్తన ఇంజిన్',
    module1Desc: 'భూగర్భ టన్నుల నుండి అమ్మకపు కార్బన్ క్రెడిట్ల వరకు',
    module2Title: 'మాడ్యూల్ 2 | ZK-క్రిప్టోగ్రఫీ గోప్యతా షీల్డ్',
    module2Desc: 'జీరో-నాలెడ్జ్ కార్బన్ రుజువు (Groth16 ZK-SNARK)',
    module3Title: 'మాడ్యూల్ 3 | ప్రత్యక్ష UPI సెటిల్మెంట్ గేట్‌వే',
    module3Desc: 'తక్షణ రైతు వాలెట్ మరియు NPCI సెటిల్మెంట్',

    trackedTonnageLabel: 'ట్రాక్ చేసిన భూగర్భ బరువు',
    mintableCreditsLabel: 'మింటబుల్ కార్బన్ క్రెడిట్లు',
    equivalencyFormula: 'ప్రపంచ సూత్రం: 1 కార్బన్ క్రెడిట్ = 1 టన్ను CO2e',
    grossRevenueValuation: 'మొత్తం క్రెడిట్ ఆదాయ విలువ',
    mintCreditsBtn: 'కార్బన్ క్రెడిట్లను సృష్టించండి',
    creditsMintedSuccess: 'బ్లాక్‌చైన్‌లో సృష్టించబడింది',

    proofStatus: 'రుజువు స్థితి',
    proofValidated: 'రుజువు తనిఖీ చేయబడింది',
    groth16HashLabel: 'లైవ్ క్రిప్టోగ్రాఫిక్ ZK-SNARK రుజువు హాష్:',
    privacyExplanationTitle: 'ZK-క్రిప్టోగ్రఫీ రైతు గోప్యతను ఎలా కాపాడుతుంది:',
    witnessMaskingDesc: 'రైతు GPS స్థానాలను దాచిన సాక్ష్య సమీకరణాలుగా మారుస్తుంది.',
    auditorComplianceDesc: 'కార్పొరేట్ కొనుగోలుదారులు స్థాన వివరాలను చూడకుండా ఆన్-చైన్ తనిఖీ చేస్తారు.',
    reverifyZkBtn: 'ZK-రుజువును మళ్లీ తనిఖీ చేయండి',

    earnedBalance: 'మొత్తం సంపాదించిన బ్యాలెన్స్',
    smartContractFeeLabel: 'స్మార్ట్ కాంట్రాక్ట్ ఆర్థిక రికార్డు:',
    platformFee: 'SIH కార్బన్ ట్రస్ట్ ఫ్లాట్‌ఫాం రుసుము (15%)',
    netPayout: 'రైతు UPIకి నికర చెల్లింపు',
    farmerUpiLabel: 'రైతు నమోదు చేసుకున్న UPI ID:',
    withdrawUpiBtn: 'UPIకి విత్‌డ్రా చేయండి',
    settlementHistoryTitle: 'ప్రత్యక్ష UPI చెల్లింపు చరిత్ర:',

    carbonReportTitle: 'సమగ్ర కార్బన్ స్టాక్ & ఆదాయ నివేదిక',
    carbonReportSubtitle: '30/60/90-రోజుల భూగర్భ సంచిత పోకడలు మరియు వాయిస్ నివేదిక.',
    readOutReportBtn: 'పూర్తి నివేదికను బిగ్గరగా చదవండి (వాయిస్)',
    readingOutReport: 'నివేదికను చదువుతోంది...',
    historicalTrendsTitle: 'భూగర్భ కార్బన్ సంచిత పోకడలు',
    past30Days: 'గత 30 రోజులు (+2.10 టన్నుల CO2e)',
    past60Days: 'గత 60 రోజులు (+5.80 టన్నుల CO2e)',
    past90Days: 'గత 90 రోజులు (+11.40 టన్నుల CO2e)',
    currentStockStatus: 'ప్రస్తుత భూగర్భ కార్బన్ నిల్వ స్థితి',
    targetDeficitCounterTitle: 'క్రెడిట్ లక్ష్య లోటు కౌంటర్',
    targetDeficitDesc: 'మీ 15వ కార్బన్ క్రెడిట్‌ను (₹2,500 విలువ) పొందడానికి మీకు ఇంకా 0.80 టన్నుల కార్బన్ అవసరం.',
    cumulativeEarningsTitle: 'మొత్తం సంపాదన & అంచనాలు',
    totalCreditsMinted: 'మొత్తం సృష్టించిన క్రెడిట్లు',
    totalPayoutsReceived: 'అందుకున్న మొత్తం UPI చెల్లింపులు',
    upcoming90DayProjection: 'రాబోయే 90 రోజుల అంచనా ఆదాయం',
    askAssistantPlaceholder: 'AI వాయిస్ అసిస్టెంట్‌ని అడగండి (ఉదా. ఈ నెలలో కార్బన్ పెరుగుదలను ఎలా పెంచాలి?)...',
    askAssistantBtn: 'అడగండి',
    speakingResponse: 'సమాధానం చెబుతోంది...',

    // Page 6 Benchmark Dashboard
    benchmarkTitle: 'బెంచ్‌మార్క్ పోలిక డాష్‌బోర్డ్ (పాత పద్ధతి vs శాటిలైట్ vs మా ఫ్లాట్‌ఫాం)',
    benchmarkSubtitle: 'పాత ప్రయోగశాల పరీక్షలు మరియు శాటిలైట్ డేటాతో మా భూగర్భ AI ఫ్లాట్‌ఫాం పోలిక.',
    readOutComparisonBtn: 'పోలిక నివేదికను చదవండి',
    readingOutComparison: 'పోలిక నివేదికను చదువుతోంది...',
    colFeature: 'పోలిక అంశం',
    colLegacy: '🧪 సాంప్రదాయ మానవీయ ల్యాబ్ కెమిస్ట్రీ',
    colSatellite: '🛰️ శాటిలైట్ రిమోట్ సెన్సింగ్ (NDVI)',
    colOurPlatform: '⚡ మా భూగర్భ ఎడ్జ్ AI ఫ్లాట్‌ఫాం',
    costSavingsSliderTitle: 'ఖర్చు పొదుపు సిమ్యులేషన్ క్యాలిక్యులేటర్',
    landAcreageLabel: 'భూమి విస్తీర్ణం (ఎకరాలు)',
    labTestingCost: 'సాంప్రదాయ ల్యాబ్ ఖర్చు',
    satelliteCost: 'శాటిలైట్ NDVI రుసుము',
    ourPlatformCost: 'మా ఎడ్జ్ AI ఫ్లాట్‌ఫాం ఖర్చు',
    totalMoneySaved: 'మొత్తం ఆదా చేసిన డబ్బు',
    savingsPercentage: 'నికర పొదుపు శాతం',
    explainRowBtn: 'వివరించండి',
    speakingRow: 'వివరిస్తోంది...',

    // Page 7 Walkley-Black Chemistry Calibration
    walkleyTitle: 'వాక్లీ-బ్లాక్ కెమిస్ట్రీ ద్వారా భూగర్భ కార్బన్ క్రమాంకనం',
    walkleySubtitle: 'అధికారిక IPCC & ICAR ల్యాబ్ పద్ధతిని మా భూగర్భ AI సెన్సార్లతో అనుసంధానించడం.',
    readOutWalkleyBtn: 'వాక్లీ-బ్లాక్ నివేదికను చదవండి',
    readingOutWalkley: 'వాక్లీ-బ్లాక్ నివేదికను చదువుతోంది...',
    formulaCardTitle: '🧪 వాక్లీ-బ్లాక్ రసాయన ఆక్సీకరణ సూత్రం',
    calcTitle: '🧮 ఇంటరాక్టివ్ వాక్లీ-బ్లాక్ టైట్రేషన్ క్యాలిక్యులేటర్',
    blankTitrationLabel: 'బ్లాంక్ టైట్రేషన్ పరిమాణం (B, mL)',
    sampleTitrationLabel: 'మట్టి నమూనా టైట్రేషన్ పరిమాణం (S, mL)',
    normalityLabel: 'FeSO4 నార్మాలిటీ (N)',
    soilWeightLabel: 'ఎండిన మట్టి బరువు (W, g)',
    bulkDensityLabel: 'మట్టి సాంద్రత (g/cm³)',
    depthLabel: 'నమూనా లోతు (cm)',
    calculatedSocPercent: 'లెక్కింబడిన మట్టి సేంద్రీయ కార్బన్ (% SOC)',
    calculatedCarbonStock: 'మొత్తం కార్బన్ నిల్వ (టన్నులు/హెక్టార్)',
    implementationStepsTitle: 'మేము మా సిస్టమ్‌లో వాక్లీ-బ్లాక్‌ను ఎలా అమలు చేస్తాము (4 దశలు)',
    step1Title: 'దశ 1: ప్రారంభ ల్యాబ్ క్రమాంకనం (రోజు 0)',
    step1Desc: 'ICAR ద్వారా ధృవీకరించబడిన ల్యాబ్‌లలో మట్టి నమూనాలను పరీక్షించి % SOC నిర్ణయించబడుతుంది.',
    step2Title: 'దశ 2: ఎడ్జ్ AI మోడల్ శిక్షణ',
    step2Desc: 'ధృవీకరించబడిన ల్యాబ్ % SOC మోడల్‌కు అందించబడుతుంది.',
    step3Title: 'దశ 3: నిరంతర 24/7 సెన్సార్ భర్తీ',
    step3Desc: 'భూగర్భ సెన్సార్లు నిరంతరం కార్బన్‌ను లెక్కిస్తాయి, ల్యాబ్ ఖర్చును ఆదా చేస్తాయి.',
    step4Title: 'దశ 4: వార్షిక ఆడిట్ తనిఖీ',
    step4Desc: 'కార్పొరేట్ కొనుగోలుదారుల కోసం సంవత్సరానికి ఒకసారి ల్యాబ్ తనిఖీ నిర్వహించబడుతుంది.',
    slideBullet1Title: '🧪 ప్రామాణిక సూచన',
    slideBullet1Desc: 'IPCC మరియు ICAR వాక్లీ-బ్లాక్ పద్ధతిని ప్రాథమిక కొలతగా ఉపయోగిస్తుంది.',
    slideBullet2Title: '🧮 శాస్త్రీయ క్రమాంకన సమీకరణం',
    slideBullet2Desc: '% SOC = [(B - S) × N × 0.003 × 100 / W] × 1.33 సూత్రం ద్వారా లెక్కిస్తుంది.',
    slideBullet3Title: '🧠 ఎడ్జ్ AI మోడల్ శిక్షణ',
    slideBullet3Desc: 'ల్యాబ్ విలువలను ESP32-S3 రాండమ్ ఫారెస్ట్ ML మోడల్‌లో ఉంచి కార్బన్‌ను అంచనా వేస్తుంది.',
    slideBullet4Title: '📉 ఖర్చు మరియు నష్టం తగ్గింపు',
    slideBullet4Desc: 'నమూనాల సేకరణకు బదులుగా నిరంతర 24/7 సెన్సార్ పరిశీలన.',
    slideBullet5Title: '📜 ఆడిటర్ సమ్మతి',
    slideBullet5Desc: 'ZK-SNARK రుజువులు మరియు వార్షిక ల్యాబ్ పరీక్షలను కలిపిన హ్యాబ్రిడ్ విధానం.',
  },

  ML: {
    selectLanguage: 'ഭാഷ തിരഞ്ഞെടുക്കുക',
    hearLanguageAgain: 'അറിയിപ്പ് വീണ്ടും കേൾക്കുക',
    switchToEnglishQuick: 'ഇംഗ്ലീഷിലേക്ക് മാറുക (Switch to English)',
    speakingLanguageNotice: 'ഭാഷാ സ്ഥിരീകരണം പറയുന്നു...',
    appTitle: 'കാർബൺസെൻസ് AI നോഡ് 402',
    appSubtitle: 'AI അധിഷ്ഠിത മണ്ണടിയിലെ കാർബൺ കണക്കെടുപ്പ്',
    page1Name: 'വിഷൻ സ്പ്ലാഷ്',
    page2Name: 'ഹാർഡ്‌വെയർ ഗ്രിഡ്',
    page3Name: 'എഡ്ജ് AI എഞ്ചിൻ',
    page4Name: 'കമാൻഡ് ഹബ്',
    page5Name: 'കാർബൺ റിപ്പോർട്ട്',
    page6Name: 'തുലനാത്മക ഡാഷ്‌ബോർഡ്',
    page7Name: 'വാക്ലി-ബ്ലാക്ക് കാലിബ്രേഷൻ',
    page8Name: 'ലാബ് ടെസ്റ്റിംഗ് രീതി 3D',
    page9Name: 'ഉപഗ്രഹ സംവേദനം 3D വീഡിയോ',
    page10Name: '3D സബ്-സോയിൽ ഡിജിറ്റൽ ട്വിൻ',
    labVideoTitle: 'കെമിസ്ട്രി സോയിൽ ടെസ്റ്റിംഗ് ലാബ് - പരിമിതികൾ',
    labVideoSubtitle: 'മണ്ണ് നാശം, 105°C ഡ്രൈയിംഗ് ഓവൻ, 20-35 ദിവസത്തെ കാലതാമസം, 35% കമ്മീഷൻ നഷ്ടം എന്നിവയുടെ 3D പഠനം.',
    labChapter1Title: 'മണ്ണ് സാമ്പിൾ എടുക്കലും ബാഗുകളും (S-0147 മുതൽ S-0426 വരെ)',
    labChapter2Title: '105°C ഡ്രൈയിംഗ് ഓവനും സൂക്ഷ്മാണു നാശവും',
    labChapter3Title: 'വാക്ലി-ബ്ലാക്ക് കെമിക്കൽ ടൈട്രേഷൻ',
    labChapter4Title: '35% കമ്മീഷൻ നഷ്ടവും ഉയർന്ന ചെലവും',
    satVideoTitle: 'ഉപഗ്രഹ വിദൂര സംവേദനം 3D വീഡിയോ & ഓർബിറ്റൽ MRV',
    satVideoSubtitle: 'ബഹിരാകാശ മൾട്ടിസ്പെക്ട്രൽ, SAR റഡാർ നിരീക്ഷണം ഭൂഗർഭ സബ്-സോയിൽ ഡിജിറ്റൽ ട്വിന്നുമായി ബന്ധിപ്പിച്ചിരിക്കുന്നു.',
    satChapter1Title: 'ഓർബിറ്റൽ പാസ് & സൺ-സിൻക്രണസ് LEO (705 കി.മീ)',
    satChapter2Title: 'മൾട്ടിസ്പെക്ട്രൽ VNIR & SWIR ഒപ്റ്റിക്കൽ സ്കാൻ',
    satChapter3Title: 'സിന്തറ്റിക് അപ്പർച്ചർ റഡാർ (SAR) മൈക്രോവേവ് സെൻസിംഗ്',
    satChapter4Title: '60 സെ.മീ സബ്-സോയിൽ പ്രോബുമായി ഗ്രൗണ്ട്-ട്രൂത്ത് ഫ്യൂഷൻ',
    twinVideoTitle: '3D സബ്-സോയിൽ ഡിജിറ്റൽ ട്വിൻ & വീഡിയോ ടൂർ',
    twinVideoSubtitle: 'മണ്ണടിയിലെ പാളികൾ, പ്ലാറ്റിനം ബയോ-റെഡോക്സ് സെൻസർ, സൗരോർജ്ജ IoT ടെലിമെട്രി എന്നിവ 3D സിനിമാറ്റിക് വീഡിയോയിലും ഇന്ററാക്ടീവ് WebGL ലും കാണുക.',
    tabVideoTour: '3D സിനിമാറ്റിക് വീഡിയോ ടൂർ',
    tab3DWebGL: 'ഇന്ററാക്ടീവ് 3D WebGL മോഡൽ',
    tabSchematic: 'അൾട്രാ-എച്ച്ഡി 3D സ്കീമാറ്റിക്സ്',
    chapter1Title: 'ഉപരിതല സ്റ്റേഷൻ & സോളാർ ടെലിമെട്രി',
    chapter2Title: 'ഹൊറൈസൺ A (0-15 സെ.മീ): ഉപരിതല മണ്ണും വേരുകളും',
    chapter3Title: 'ഹൊറൈസൺ B (15-30 സെ.മീ): പ്ലാറ്റിനം റെഡോക്സ് പ്രോബ്',
    chapter4Title: 'ഹൊറൈസൺ C (30-60 സെ.മീ): ആഴത്തിലുള്ള കാർബൺ സംഭരണി',
    liveSimulation: 'സജീവം',
    paused: 'നിർത്തിവെച്ചു',
    voiceAssistant: 'AI വോയ്സ് അസിസ്റ്റന്റ്',

    visionBanner: 'AI ഉപയോഗിച്ചുള്ള മണ്ണടിയിലെ കാർബൺ കണക്കെടുപ്പ്: മണ്ണിന്റെ അദൃശ്യ ഡാറ്റ കർഷകന്റെ സമ്പത്താക്കുന്നു.',
    visionSubtitle: 'ഇന്ത്യൻ കൃഷിക്കായി മണ്ണടിയിലെ സൂക്ഷ്മാണു ഇലക്ട്രോൺ ഫ്ലക്സ് ട്രാക്കിംഗും തൽക്ഷണ NPCI UPI കാർബൺ സെറ്റിൽമെന്റും.',
    initializeSystem: 'സിസ്റ്റം ആരംഭിക്കുക',
    systemInitialized: 'സിസ്റ്റം സജീവമാണ്',
    naturalRootSystem: 'സ്വാഭാവിക സസ്യ വേര് പടലം (0-30 സെ.മീ)',
    digitalLoraMesh: 'ഗ്രീൻ ഡിജിറ്റൽ LoRa മെഷ് ഗ്രിഡ്',
    subterraneanMicrobial: 'റൈസോസ്ഫിയർ ഇലക്ട്രോൺ കൈമാറ്റം (Eh mV)',
    encryptedLoraProtocol: 'ATECC608A എൻക്രിപ്റ്റ് ചെയ്ത LoRaWAN ഡാറ്റ',

    hardwareTitle: 'ഹാർഡ്‌വെയർ & മണ്ണടിയിലെ ഉപകരണ ടെലിമെട്രി ഗ്രിഡ്',
    hardwareSubtitle: 'പ്ലാറ്റിനം റെഡോക്സ്, TDR ഈർപ്പം, ESP32-S3 എഡ്ജ് ML എന്നിവയിൽ നിന്നുള്ള തത്സമയ സെൻസർ ഡാറ്റ.',
    resetHardware: 'ഹാർഡ്‌വെയർ റീസെറ്റ് ചെയ്യുക',
    simulateFluctuations: 'മണ്ണിന്റെ തത്സമയ മാറ്റങ്ങൾ അനുകരിക്കുന്നു',

    edgeTitle: 'എഡ്ജ് AI മണ്ണടിയിലെ കാർബൺ വിശകലന എഞ്ചിൻ',
    edgeSubtitle: 'ESP32-S3 റാൻഡം ഫോറസ്റ്റ് ML മോഡൽ വഴി സ്ഥിരീകരിച്ച മണ്ണിലെ ജൈവ കാർബൺ അളവ്.',
    avgDailyCarbon: 'ശരാശരി പ്രതിദിന കാർബൺ അളവ്',
    peakCarbonPoint: 'ഏറ്റവും ഉയർന്ന കാർബൺ സംഭരണ സമയം (ഉച്ചയ്ക്ക് 2:30)',
    lowestCarbonPoint: 'ഏറ്റവും കുറഞ്ഞ കാർബൺ സംഭരണ സമയം (പുലർച്ചെ 4:00)',
    peakCarbonDesc: 'പരമാവധി സൂക്ഷ്മാണു താപ പ്രവർത്തനം.',
    lowestCarbonDesc: 'വേരുപടലത്തിലെ രാത്രികാല ജൈവ ശ്വസന പ്രക്രിയ.',
    aiConversionFunnel: 'എഡ്ജ് AI പരിവർത്തന ഫണൽ',
    rawVoltageInput: 'പ്ലാറ്റിനം റെഡോക്സ് വോൾട്ടേജ് (mV)',
    moistureInput: 'TDR മണ്ണിന്റെ ഈർപ്പം (% VWC)',
    randomForestModel: 'ESP32-S3 റാൻഡം ഫോറസ്റ്റ് ML മോഡൽ',
    outputCarbonTonnage: 'സ്ഥിരീകരിച്ച SOC കാർബൺ ഭാരം (ടൺ/ഹെക്ടർ)',

    commandTitle: 'ഇന്ററാക്ടീവ് കമാൻഡ് ഹബ്',
    commandSubtitle: 'കാർബൺ ക്രെഡിറ്റ് മിന്റിംഗ്, സ്വകാര്യത പരിശോധന, നേരിട്ടുള്ള UPI ബാങ്ക് സെറ്റിൽമെന്റ്.',
    module1Title: 'മോഡ്യൂൾ 1 | കാർബൺ ക്രെഡിറ്റ് പരിവർത്തന എഞ്ചിൻ',
    module1Desc: 'മണ്ണടിയിലെ ടൺ ഭാരം മുതൽ വൽക്കരിക്കാവുന്ന കാർബൺ ക്രെഡിറ്റുകൾ വരെ',
    module2Title: 'മോഡ്യൂൾ 2 | ZK-ക്രിപ്റ്റോഗ്രാഫി സ്വകാര്യതാ ഷീൽഡ്',
    module2Desc: 'സീറോ-നോളജ് കാർബൺ തെളിവ് (Groth16 ZK-SNARK)',
    module3Title: 'മോഡ്യൂൾ 3 | ഡയറക്റ്റ്-ടു-UPI സെറ്റിൽമെന്റ് ഗേറ്റ്‌വേ',
    module3Desc: 'തൽക്ഷണ കർഷക വാലറ്റും NPCI സെറ്റിൽമെന്റും',

    trackedTonnageLabel: 'രേഖപ്പെടുത്തിയ മണ്ണടിയിലെ ടൺ ഭാരം',
    mintableCreditsLabel: 'വിൽപ്പനയോഗ്യമായ കാർബൺ ക്രെഡിറ്റുകൾ',
    equivalencyFormula: 'ആഗോള സൂത്രവാക്യം: 1 കാർബൺ ക്രെഡിറ്റ് = 1 ടൺ CO2e',
    grossRevenueValuation: 'ആകെ ക്രെഡിറ്റ് വരുമാന മൂല്യം',
    mintCreditsBtn: 'കാർബൺ ക്രെഡിറ്റുകൾ നിർമ്മിക്കുക',
    creditsMintedSuccess: 'ബ്ലോക്ക്ചെയിനിൽ നിർമ്മിച്ചു',

    proofStatus: 'തെളിവ് നില',
    proofValidated: 'തെളിവ് പരിശോധിച്ചു',
    groth16HashLabel: 'തത്സമയ ക്രിപ്റ്റോഗ്രാഫിക് ZK-SNARK തെളിവ് ഹാഷ്:',
    privacyExplanationTitle: 'ZK-ക്രിപ്റ്റോഗ്രാഫി കർഷകന്റെ സ്വകാര്യത എങ്ങനെ സംരക്ഷിക്കുന്നു:',
    witnessMaskingDesc: 'കർഷകന്റെ GPS വിവരങ്ങൾ മറഞ്ഞിരിക്കുന്ന ഗണിത സൂത്രവാക്യങ്ങളാക്കി മാറ്റുന്നു.',
    auditorComplianceDesc: 'കോർപ്പറേറ്റ് ഉപഭോക്താക്കൾ ലൊക്കേഷൻ വിവരങ്ങൾ കാണാതെ ഓൺ-ചെയിൻ സ്ഥിരീകരിക്കുന്നു.',
    reverifyZkBtn: 'ZK-തെളിവ് വീണ്ടും പരിശോധിക്കുക',

    earnedBalance: 'ആകെ സമ്പാദിച്ച തുക',
    smartContractFeeLabel: 'സ്മാർട്ട് കോൺട്രാക്ട് സാമ്പത്തിക സെറ്റിൽമെന്റ് ലെഡ്ജർ:',
    platformFee: 'SIH കാർബൺ ട്രസ്റ്റ് പ്ലാറ്റ്‌ഫോം ഫീസ് (15%)',
    netPayout: 'കർഷകന്റെ UPI ലേക്ക് ലഭിക്കുന്ന അറ്റ തുക',
    farmerUpiLabel: 'കർഷകന്റെ രജിസ്റ്റർ ചെയ്ത UPI ഐഡി:',
    withdrawUpiBtn: 'UPI ലേക്ക് പിൻവലിക്കുക',
    settlementHistoryTitle: 'നേരിട്ടുള്ള UPI സെറ്റിൽമെന്റ് ചരിത്രം:',

    carbonReportTitle: 'സമഗ്ര കാർബൺ സ്റ്റോക്കും വരുമാന റിപ്പോർട്ടും',
    carbonReportSubtitle: '30/60/90-ദിവസത്തെ മണ്ണടിയിലെ കാർബൺ ശേഖരണ റിപ്പോർട്ട്.',
    readOutReportBtn: 'മുഴുവൻ റിപ്പോർട്ടും ഉറക്കെ വായിക്കുക (ശബ്ദം)',
    readingOutReport: 'റിപ്പോർട്ട് ഉറക്കെ വായിക്കുന്നു...',
    historicalTrendsTitle: 'മണ്ണടിയിലെ കാർബൺ ശേഖരണ പ്രവണതകൾ',
    past30Days: 'കഴിഞ്ഞ 30 ദിവസങ്ങൾ (+2.10 ടൺ CO2e)',
    past60Days: 'കഴിഞ്ഞ 60 ദിവസങ്ങൾ (+5.80 ടൺ CO2e)',
    past90Days: 'കഴിഞ്ഞ 90 ദിവസങ്ങൾ (+11.40 ടൺ CO2e)',
    currentStockStatus: 'നിലവിലെ മണ്ണടിയിലെ കാർബൺ ശേഖര നില',
    targetDeficitCounterTitle: 'ക്രെഡിറ്റ് ലക്ഷ്യ കുറവ് കൗണ്ടർ',
    targetDeficitDesc: 'നിങ്ങളുടെ 15-ാമത്തെ കാർബൺ ക്രെഡിറ്റ് (₹2,500 മൂല്യം) നേടാൻ ഇനി 0.80 ടൺ കാർബൺ കൂടി ആവശ്യമാണ്.',
    cumulativeEarningsTitle: 'ആകെ സമ്പാദ്യവും പ്രതീക്ഷിക്കുന്ന വരുമാനവും',
    totalCreditsMinted: 'നിർമ്മിച്ച ആകെ ക്രെഡിറ്റുകൾ',
    totalPayoutsReceived: 'ലഭിച്ച ആകെ UPI തുക',
    upcoming90DayProjection: 'അടുത്ത 90 ദിവസത്തിൽ പ്രതീക്ഷിക്കുന്ന വരുമാനം',
    askAssistantPlaceholder: 'AI വോയ്സ് അസിസ്റ്റന്റിനോട് ചോദിക്കുക (ഉദാ. ഈ മാസം കാർബൺ വളർച്ച എങ്ങനെ കൂട്ടാം?)...',
    askAssistantBtn: 'ചോദിക്കുക',
    speakingResponse: 'മറുപടി പറയുന്നു...',

    // Page 6 Benchmark Dashboard
    benchmarkTitle: 'ബെഞ്ച്മാർക്ക് തുലനാത്മക ഡാഷ്‌ബോർഡ് (പഴയ രീതി vs ഉപഗ്രഹം vs ഞങ്ങളുടെ പ്ലാറ്റ്‌ഫോം)',
    benchmarkSubtitle: 'പഴയ ലാബ് ടെസ്റ്റിംഗും സാറ്റലൈറ്റ് ഡാറ്റയുമായി ഞങ്ങളുടെ പ്ലാറ്റ്‌ഫോമിന്റെ താരതമ്യം.',
    readOutComparisonBtn: 'താരതമ്യ റിപ്പോർട്ട് ഉറക്കെ വായിക്കുക',
    readingOutComparison: 'താരതമ്യ റിപ്പോർട്ട് ഉറക്കെ വായിക്കുന്നു...',
    colFeature: 'താരതമ്യ സവിശേഷത',
    colLegacy: '🧪 പരമ്പരാഗത മാന്വൽ ലാബ് കെമിസ്ട്രി',
    colSatellite: '🛰️ സാറ്റലൈറ്റ് റിമോട്ട് സെൻസിംഗ് (NDVI)',
    colOurPlatform: '⚡ ഞങ്ങളുടെ മണ്ണടിയിലെ എഡ്ജ് AI പ്ലാറ്റ്‌ഫോം',
    costSavingsSliderTitle: 'ചെലവ് ലാഭിക്കൽ സിമുലേഷൻ കാൽക്കുലേറ്റർ',
    landAcreageLabel: 'സ്ഥല വിസ്തീർണ്ണം (ഏക്കർ)',
    labTestingCost: 'പരമ്പരാഗത ലാബ് ചെലവ്',
    satelliteCost: 'സാറ്റലൈറ്റ് NDVI ഫീസ്',
    ourPlatformCost: 'ഞങ്ങളുടെ എഡ്ജ് AI പ്ലാറ്റ്‌ഫോം ചെലവ്',
    totalMoneySaved: 'ആകെ ലാഭിച്ച പണം',
    savingsPercentage: 'അറ്റ ലാഭ ശതമാനം',
    explainRowBtn: 'വിശദീകരിക്കുക',
    speakingRow: 'വിശദീകരിക്കുന്നു...',

    // Page 7 Walkley-Black Chemistry Calibration
    walkleyTitle: 'വാക്ലി-ബ്ലാക്ക് രസതന്ത്രത്തിലൂടെയുള്ള കാർബൺ കാലിബ്രേഷൻ',
    walkleySubtitle: 'ഔദ്യോഗിക IPCC & ICAR ലാബ് രീതി ഞങ്ങളുടെ മണ്ണടിയിലെ AI സെൻസറുകളുമായി ബന്ധിപ്പിക്കുന്നു.',
    readOutWalkleyBtn: 'വാക്ലി-ബ്ലാക്ക് റിപ്പോർട്ട് വായിക്കുക',
    readingOutWalkley: 'വാക്ലി-ബ്ലാക്ക് റിപ്പോർട്ട് വായിക്കുന്നു...',
    formulaCardTitle: '🧪 വാക്ലി-ബ്ലാക്ക് കെമിക്കൽ ഓക്സിഡേഷൻ സൂത്രവാക്യം',
    calcTitle: '🧮 ഇന്ററാക്ടീവ് വാക്ലി-ബ്ലാക്ക് ടൈട്രേഷൻ കാൽക്കുലേറ്റർ',
    blankTitrationLabel: 'ബ്ലാങ്ക് ടൈട്രേഷൻ അളവ് (B, mL)',
    sampleTitrationLabel: 'മണ്ണ് സാമ്പിൾ ടൈട്രേഷൻ അളവ് (S, mL)',
    normalityLabel: 'FeSO4 നോർമാലിറ്റി (N)',
    soilWeightLabel: 'ഉണങ്ങിയ മണ്ണിന്റെ ഭാരം (W, g)',
    bulkDensityLabel: 'മണ്ണിന്റെ സാന്ദ്രത (g/cm³)',
    depthLabel: 'സാമ്പിൾ ആഴം (cm)',
    calculatedSocPercent: 'കണക്കാക്കിയ മണ്ണിലെ ജൈവ കാർബൺ (% SOC)',
    calculatedCarbonStock: 'ആകെ കാർബൺ ശേഖരം (ടൺ/ഹെക്ടർ)',
    implementationStepsTitle: 'ഞങ്ങൾ വാക്ലി-ബ്ലാക്ക് രീതി എങ്ങനെ നടപ്പിലാക്കുന്നു (4 ഘട്ടങ്ങൾ)',
    step1Title: 'ഘട്ടം 1: ആരംഭ ലാബ് കാലിബ്രേഷൻ (ദിവസം 0)',
    step1Desc: 'ICAR സാക്ഷ്യപ്പെടുത്തിയ ലാബുകളിൽ മണ്ണ് പരിശോധിച്ച് അടിസ്ഥാന % SOC നിർണ്ണയിക്കുന്നു.',
    step2Title: 'ഘട്ടം 2: എഡ്ജ് AI മോഡൽ പരിശീലനം',
    step2Desc: 'ലാബ് പരിശോധിച്ച % SOC റാRandom Forest ML മോഡലിലേക്ക് നൽകുന്നു.',
    step3Title: 'ഘട്ടം 3: 24/7 തുടർച്ചയായ സെൻസർ പ്രവർത്തനം',
    step3Desc: 'മണ്ണടിയിലെ സെൻസറുകൾ തത്സമയം കാർബൺ കണക്കാക്കുന്നു, ലാബ് ചെലവുകൾ ഒഴിവാക്കുന്നു.',
    step4Title: 'ഘട്ടം 4: വാർഷിക ഓഡിറ്റ് പരിശോധന',
    step4Desc: 'കോർപ്പറേറ്റ് ഉപഭോക്താക്കൾക്കായി വർഷത്തിലൊരിക്കൽ ലാബ് പരിശോധന നടത്തുന്നു.',
    slideBullet1Title: '🧪 ഔദ്യോഗിക മാനദണ്ഡം',
    slideBullet1Desc: 'IPCC, ICAR വാക്ലി-ബ്ലാക്ക് രീതി അടിസ്ഥാനമാക്കി പ്രവർത്തിക്കുന്നു.',
    slideBullet2Title: '🧮 ശാസ്ത്രീയ സൂത്രവാക്യം',
    slideBullet2Desc: '% SOC = [(B - S) × N × 0.003 × 100 / W] × 1.33 സമവാക്യം ഉപയോഗിക്കുന്നു.',
    slideBullet3Title: '🧠 എഡ്ജ് AI മോഡൽ ട്രെയിനിംഗ്',
    slideBullet3Desc: 'ESP32-S3 ML മോഡലിലേക്ക് ലാബ് ഡാറ്റ നൽകി കാർബൺ കണ്ടെത്തുന്നു.',
    slideBullet4Title: '📉 ചെലവ് കുറയ്ക്കൽ',
    slideBullet4Desc: 'തുടർച്ചയായ 24/7 സെൻസർ നിരീക്ഷണം വഴി വലിയ തുക ലാഭിക്കുന്നു.',
    slideBullet5Title: '📜 ഓഡിറ്റർ അനുമതി',
    slideBullet5Desc: 'ZK-SNARK തെളിവുകളും വാർഷിക ലാബ് പരിശോധനകളും ചേർന്ന സംവിധാനം.',
  },

  KN: {
    selectLanguage: 'ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    hearLanguageAgain: 'ಘೋಷಣೆಯನ್ನು ಮತ್ತೊಮ್ಮೆ ಕೇಳಿ',
    switchToEnglishQuick: 'ಇಂಗ್ಲಿಷ್‌ಗೆ ಬದಲಿಸಿ (Switch to English)',
    speakingLanguageNotice: 'ಭಾಷೆಯ ದೃಢೀಕರಣವನ್ನು ಮಾತನಾಡಲಾಗುತ್ತಿದೆ...',
    appTitle: 'ಕಾರ್ಬನ್‌ಸೆನ್ಸ್ AI ನೋಡ್ 402',
    appSubtitle: 'AI-ಆಧಾರಿತ ಮಣ್ಣಿನೊಳಗಿನ ಕಾರ್ಬನ್ ಲೆಕ್ಕಪತ್ರ',
    page1Name: 'ವಿಷನ್ ಸ್ಪ್ಲಾಶ್',
    page2Name: 'ಹಾರ್ಡ್‌ವೇರ್ ಗ್ರಿಡ್',
    page3Name: 'ಎಡ್ಜ್ AI ಎಂಜಿನ್',
    page4Name: 'ಕಮಾಂಡ್ ಹಬ್',
    page5Name: 'ಕಾರ್ಬನ್ ವರದಿ',
    page6Name: 'ಹೋಲಿಕೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    page7Name: 'ವಾಕ್ಲಿ-ಬ್ಲ್ಯಾಕ್ ಕ್ಯಾಲಿಬ್ರೇಶನ್',
    page8Name: 'ಲ್ಯಾಬ್ ಪರೀಕ್ಷಾ ವಿಧಾನ 3D',
    page9Name: 'ಉಪಗ್ರಹ ಸಂವೇದನೆ 3D ವೀಡಿಯೊ',
    page10Name: '3D ಮಣ್ಣಿನೊಳಗಿನ ಡಿಜಿಟಲ್ ಟ್ವಿನ್',
    labVideoTitle: 'ರಸಾಯನಶಾಸ್ತ್ರ ಮಣ್ಣು ಪರೀಕ್ಷಾ ಪ್ರಯೋಗಾಲಯ - ನ್ಯೂನತೆಗಳು',
    labVideoSubtitle: 'ಮಣ್ಣಿನ ವ್ಯರ್ಥತೆ, 105°C ಒಣಗಿಸುವ ಓವನ್, 20-35 ದಿನಗಳ ವಿಳಂಬ, 35% ಮಧ್ಯವರ್ತಿ ಕಡಿತ ಮತ್ತು ವ್ಯತ್ಯಾಸಗಳ 3D ವಿಶ್ಲೇಷಣೆ.',
    labChapter1Title: 'ಮಣ್ಣಿನ ಮಾದರಿ ಸಂಗ್ರಹ ಮತ್ತು ಬ್ಯಾಗ್‌ಗಳು (S-0147 ರಿಂದ S-0426)',
    labChapter2Title: '105°C ಒಣಗಿಸುವ ಓವನ್ ಮತ್ತು ಸೂಕ್ಷ್ಮಾಣುಗಳ ನಾಶ',
    labChapter3Title: 'ವಾಕ್ಲಿ-ಬ್ಲ್ಯಾಕ್ ರಾಸಾಯನಿಕ ಟೈಟ್ರೇಶನ್',
    labChapter4Title: '35% ಕಮಿಷನ್ ಕಡಿತ ಮತ್ತು ಹೆಚ್ಚಿನ ಯಂತ್ರೋಪಕರಣ ವೆಚ್ಚ',
    satVideoTitle: 'ಉಪಗ್ರಹ ರಿಮೋಟ್ ಸೆನ್ಸಿಂಗ್ 3D ವೀಡಿಯೊ & ಕಕ್ಷೆಯ MRV',
    satVideoSubtitle: 'ಬಾಹ್ಯಾಕಾಶ ಆಧಾರಿತ ಮಲ್ಟಿಸ್ಪೆಕ್ಟ್ರಲ್ ಮತ್ತು SAR ಮೈಕ್ರೊವೇವ್ ರೇಡಾರ್ ಮಾನಿಟರಿಂಗ್ ಅನ್ನು ಭೂಗತ ಸಬ್-ಮಣ್ಣಿನ ಡಿಜಿಟಲ್ ಟ್ವಿನ್‌ನೊಂದಿಗೆ ಜೋಡಿಸಲಾಗಿದೆ.',
    satChapter1Title: 'ಕಕ್ಷೆಯ ಪಾಸ್ ಮತ್ತು ಸೂರ್ಯ-ಸಿಂಕ್ರೊನಸ್ LEO (705 ಕಿ.ಮೀ)',
    satChapter2Title: 'ಮಲ್ಟಿಸ್ಪೆಕ್ಟ್ರಲ್ VNIR ಮತ್ತು SWIR ಆಪ್ಟಿಕಲ್ ಸ್ಕ್ಯಾನ್',
    satChapter3Title: 'ಸಿಂಥೆಟಿಕ್ ಅಪರ್ಚರ್ ರೇಡಾರ್ (SAR) ಮೈಕ್ರೋವೇವ್ ಸೆನ್ಸಿಂಗ್',
    satChapter4Title: '60 ಸೆಂ.ಮೀ ಸಬ್-ಮಣ್ಣಿನ ಪ್ರೋಬ್‌ನೊಂದಿಗೆ ಗ್ರೌಂಡ್-ಟ್ರೂತ್ ಫ್ಯೂಷನ್',
    twinVideoTitle: '3D ಮಣ್ಣಿನೊಳಗಿನ ಡಿಜಿಟಲ್ ಟ್ವಿನ್ & ವೀಡಿಯೊ ಟೂರ್',
    twinVideoSubtitle: 'ಮಣ್ಣಿನ ಪದರಗಳು, ಪ್ಲಾಟಿನಮ್ ಬಯೋ-ರೆಡಾಕ್ಸ್ ಸೆನ್ಸಾರ್ ಮತ್ತು ಸೌರ IoT ಟೆಲಿಮೆಟ್ರಿಯನ್ನು 3D ಸಿನೆಮ್ಯಾಟಿಕ್ ವೀಡಿಯೊ ಮತ್ತು ಇಂಟರ್ಯಾಕ್ಟಿವ್ WebGL ನಲ್ಲಿ ಅನ್ವೇಷಿಸಿ.',
    tabVideoTour: '3D ಸಿನೆಮ್ಯಾಟಿಕ್ ವೀಡಿಯೊ ಟೂರ್',
    tab3DWebGL: 'ಇಂಟರ್ಯಾಕ್ಟಿವ್ 3D WebGL ಮಾದರಿ',
    tabSchematic: 'ಅಲ್ಟ್ರಾ-HD 3D ರೇಖಾಚಿತ್ರ',
    chapter1Title: 'ಮೇಲ್ಮೈ ನಿಲ್ದಾಣ ಮತ್ತು ಸೌರ ಟೆಲಿಮೆಟ್ರಿ',
    chapter2Title: 'ಹೊರೈಜಾನ್ A (0-15 ಸೆಂ.ಮೀ): ಮೇಲ್ಮಣ್ಣು ಮತ್ತು ಬೇರುಗಳು',
    chapter3Title: 'ಹೊರೈಜಾನ್ B (15-30 ಸೆಂ.ಮೀ): ಪ್ಲಾಟಿನಂ ರೆಡಾಕ್ಸ್ ಪ್ರೋಬ್',
    chapter4Title: 'ಹೊರೈಜಾನ್ C (30-60 ಸೆಂ.ಮೀ): ಆಳವಾದ ಕಾರ್ಬನ್ ಸಂಗ್ರಹಣೆ',
    liveSimulation: 'ಸಕ್ರಿಯ',
    paused: 'ನಿಲ್ಲಿಸಲಾಗಿದೆ',
    voiceAssistant: 'AI ವಾಯ್ಸ್ ಅಸಿಸ್ಟೆಂಟ್',

    visionBanner: 'AI-ಚಾಲಿತ ಮಣ್ಣಿನೊಳಗಿನ ಕಾರ್ಬನ್ ಲೆಕ್ಕಪತ್ರ: ಭೂಮಿಯ ಅದೃಶ್ಯ ಡೇಟಾವನ್ನು ರೈತನ ಸಂಪತ್ತಾಗಿ ಪರಿವರ್ತಿಸುವುದು.',
    visionSubtitle: 'ಭಾರತೀಯ ಕೃಷಿಗಾಗಿ ಮಣ್ಣಿನೊಳಗಿನ ಸೂಕ್ಷ್ಮಜೀವಿ ಎಲೆಕ್ಟ್ರಾನ್ ಹರಿವಿನ ಟ್ರ್ಯಾಕಿಂಗ್ ಮತ್ತು ತ್ವರಿತ NPCI UPI ಕಾರ್ಬನ್ ಪಾವತಿ.',
    initializeSystem: 'ಸಿಸ್ಟಮ್ ಪ್ರಾರಂಭಿಸಿ',
    systemInitialized: 'ಸಿಸ್ಟಮ್ ಸಕ್ರಿಯವಾಗಿದೆ',
    naturalRootSystem: 'ನೈಸರ್ಗಿಕ ಸಸ್ಯದ ಬೇರಿನ ವ್ಯವಸ್ಥೆ (0-30 ಸೆಂ.ಮೀ)',
    digitalLoraMesh: 'ಗ್ರೀನ್ ಡಿಜಿಟಲ್ LoRa ಮೆಶ್ ಗ್ರಿಡ್',
    subterraneanMicrobial: 'ಸಕ್ರಿಯ ರೈಜೋಸ್ಫಿಯರ್ ಎಲೆಕ್ಟ್ರಾನ್ ವರ್ಗಾವಣೆ (Eh mV)',
    encryptedLoraProtocol: 'ATECC608A ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿದ LoRaWAN ಡೇಟಾ',

    hardwareTitle: 'ಹಾರ್ಡ್‌ವೇರ್ ಮತ್ತು ಮಣ್ಣಿನೊಳಗಿನ ಉಪಕರಣಗಳ ಟೆಲಿಮೆಟ್ರಿ ಗ್ರಿಡ್',
    hardwareSubtitle: 'ಪ್ಲಾಟಿನಂ ರೆಡಾಕ್ಸ್, TDR ತೇವಾಂಶ ಮತ್ತು ESP32-S3 ಎಡ್ಜ್ ML ನಿಂದ ನೇರ ಸೆನ್ಸಾರ್ ಅಳತೆಗಳು.',
    resetHardware: 'ಹಾರ್ಡ್‌ವೇರ್ ಮರುಹೊಂದಿಸಿ',
    simulateFluctuations: 'ನೈಜ-ಸಮಯದ ಮಣ್ಣಿನ ಬದಲಾವಣೆಗಳ ಸಿಮ್ಯುಲೇಶನ್',

    edgeTitle: 'ಎಡ್ಜ್ AI ಮಣ್ಣಿನೊಳಗಿನ ಕಾರ್ಬನ್ ವಿಶ್ಲೇಷಣೆ ಎಂಜಿನ್',
    edgeSubtitle: 'ESP32-S3 ರಾಂಡಮ್ ಫಾರೆಸ್ಟ್ ML ಮಾದರಿಯಿಂದ ದೃಢೀಕರಿಸಲ್ಪಟ್ಟ ಮಣ್ಣಿನ ಜೈವಿಕ ಕಾರ್ಬನ್ ಸಾಂದ್ರತೆ.',
    avgDailyCarbon: 'ಸರಾಸರಿ ದೈನಂದಿನ ಕಾರ್ಬನ್ ಮೌಲ್ಯ',
    peakCarbonPoint: 'ಗರಿಷ್ಠ ಕಾರ್ಬನ್ ಸಂಗ್ರಹಣೆ സമയം (ಮಧ್ಯಾಹ್ನ 2:30)',
    lowestCarbonPoint: 'ಕನಿಷ್ಠ ಕಾರ್ಬನ್ ಸಂಗ್ರಹಣೆ സമയം (ಬೆಳಗಿನ ಜಾವ 4:00)',
    peakCarbonDesc: 'ಗರಿಷ್ಠ ಮಣ್ಣಿನೊಳಗಿನ ಸೂಕ್ಷ್ಮಜೀವಿ ಶಾಖದ ಚಟುವಟಿಕೆ.',
    lowestCarbonDesc: 'ಬೇರಿನ ಪ್ರದೇಶದಲ್ಲಿ ರಾತ್ರಿಯ ಜೈವಿಕ ಉಸಿರಾಟದ ಪ್ರಕ್ರಿಯೆ.',
    aiConversionFunnel: 'ಎಡ್ಜ್ AI ಪರಿವರ್ತನೆ ಫನೆಲ್',
    rawVoltageInput: 'ಪ್ಲಾಟಿನಂ ರೆಡಾಕ್ಸ್ ವೋಲ್ಟೇಜ್ (mV)',
    moistureInput: 'TDR ಮಣ್ಣಿನ ತೇವಾಂಶ (% VWC)',
    randomForestModel: 'ESP32-S3 ರಾಂಡಮ್ ಫಾರೆಸ್ಟ್ ML ಮಾದರಿ',
    outputCarbonTonnage: 'ದೃಢೀಕರಿಸಲ್ಪಟ್ಟ SOC ಕಾರ್ಬನ್ ತೂಕ (ಟನ್‌ಗಳು/ಹೆಕ್ಟೇರ್)',

    commandTitle: 'ಇಂಟರ್ಯಾಕ್ಟಿವ್ ಕಮಾಂಡ್ ಹಬ್',
    commandSubtitle: 'ಕಾರ್ಬನ್ ಕ್ರೆಡಿಟ್ ಮಿಂಟಿಂಗ್, ಗೌಪ್ಯತೆ ಪರಿಶೀಲನೆ ಮತ್ತು ನೇರ UPI ಬ್ಯಾಂಕ್ ಪಾವತಿ.',
    module1Title: 'ಮಾಡ್ಯೂಲ್ 1 | ಕಾರ್ಬನ್ ಕ್ರೆಡಿಟ್ ಪರಿವರ್ತನೆ ಎಂಜಿನ್',
    module1Desc: 'ಮಣ್ಣಿನೊಳಗಿನ ಟನ್ ತೂಕದಿಂದ ಮಾರಾಟ ಮಾಡಬಹುದಾದ ಕಾರ್ಬನ್ ಕ್ರೆಡಿಟ್‌ಗಳವರೆಗೆ',
    module2Title: 'ಮಾಡ್ಯೂಲ್ 2 | ZK-ಕ್ರಿಪ್ಟೋಗ್ರಫಿ ಗೌಪ್ಯತೆ ಶೀಲ್ಡ್',
    module2Desc: 'ಝೀರೋ-ನಾಲೆಡ್ಜ್ ಕಾರ್ಬನ್ ಪುರಾವೆ ದೃಢೀಕರಣ (Groth16 ZK-SNARK)',
    module3Title: 'ಮಾಡ್ಯೂಲ್ 3 | ಡೈರೆಕ್ಟ್-ಟು-UPI ಸೆಟಲ್ಮೆಂಟ್ ಗೇಟ್‌ವೇ',
    module3Desc: 'ತ್ವರಿತ ರೈತ ವಾಲೆಟ್ ಮತ್ತು NPCI ಪಾವತಿ',

    trackedTonnageLabel: 'ದಾಖಲಾದ ಮಣ್ಣಿನೊಳಗಿನ ಟನ್ ತೂಕ',
    mintableCreditsLabel: 'ಮಾರಾಟ ಮಾಡಬಹುದಾದ ಕಾರ್ಬನ್ ಕ್ರೆಡಿಟ್‌ಗಳು',
    equivalencyFormula: 'ಜಾಗತಿಕ ಸೂತ್ರ: 1 ಕಾರ್ಬನ್ ಕ್ರೆಡಿಟ್ = 1 ಟನ್ CO2e',
    grossRevenueValuation: 'ಒಟ್ಟು ಕ್ರೆಡಿಟ್ ಆದಾಯ ಮೌಲ್ಯ',
    mintCreditsBtn: 'ಕಾರ್ಬನ್ ಕ್ರೆಡಿಟ್‌ಗಳನ್ನು ಸೃಷ್ಟಿಸಿ',
    creditsMintedSuccess: 'ಬ್ಲಾಕ್‌ಚೈನ್‌ನಲ್ಲಿ ಸೃಷ್ಟಿಸಲಾಗಿದೆ',

    proofStatus: 'ಪುರಾವೆ ಸ್ಥಿತಿ',
    proofValidated: 'ಪುರಾವೆ ದೃಢೀಕರಿಸಲಾಗಿದೆ',
    groth16HashLabel: 'ನೈಜ-ಸಮಯದ ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ZK-SNARK ಪುರಾವೆ ಹ್ಯಾಶ್:',
    privacyExplanationTitle: 'ZK-ಕ್ರಿಪ್ಟೋಗ್ರಫಿ ರೈತನ ಗೌಪ್ಯತೆಯನ್ನು ಹೇಗೆ ರಕ್ಷಿಸುತ್ತದೆ:',
    witnessMaskingDesc: 'ರೈತನ GPS ಸ್ಥಳದ ವಿವರಗಳನ್ನು ಮರೆಮಾಡಿದ ಗಣಿತದ ಸೂತ್ರಗಳಾಗಿ ಪರಿವರ್ತಿಸುತ್ತದೆ.',
    auditorComplianceDesc: 'ಕಾರ್ಪೊರೇಟ್ ಕ his ೊಳ್ಳುವವರು ಸ್ಥಳದ ವಿವರಗಳನ್ನು ನೋಡದೆ ಪರಿಶೀಲಿಸುತ್ತಾರೆ.',
    reverifyZkBtn: 'ZK-ಪುರಾವೆಯನ್ನು ಮರು-ಪರಿಶೀಲಿಸಿ',

    earnedBalance: 'ಒಟ್ಟು ಗಳಿಸಿದ ಬಾಕಿ',
    smartContractFeeLabel: 'ಸ್ಮಾರ್ಟ್ ಕಾಂಟ್ರಾಕ್ಟ್ ಹಣಕಾಸು ಪಾವತಿ ಲೆಡ್ಜರ್:',
    platformFee: 'SIH ಕಾರ್ಬನ್ ಟ್ರಸ್ಟ್ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಶುಲ್ಕ (15%)',
    netPayout: 'ರೈತನ UPI ಗೆ ನಿವ್ವಳ ನೇರ ಪಾವತಿ',
    farmerUpiLabel: 'ರೈತ ನೋಂದಾಯಿತ UPI ID:',
    withdrawUpiBtn: 'UPI ಗೆ ಡ್ರಾ ಮಾಡಿ',
    settlementHistoryTitle: 'ನೇರ UPI ಪಾವತಿ ಇತಿಹಾಸ ಲಾಗ್:',

    carbonReportTitle: 'ಸಮಗ್ರ ಕಾರ್ಬನ್ ಸ್ಟಾಕ್ ಮತ್ತು ಆದಾಯ ವರದಿ',
    carbonReportSubtitle: '30/60/90-ದಿನಗಳ ಮಣ್ಣಿನೊಳಗಿನ ಸಂಗ್ರಹಣೆ ಪ್ರವೃತ್ತಿಗಳು ಮತ್ತು ವಾಯ್ಸ್ ವರದಿ.',
    readOutReportBtn: 'ಸಂಪೂರ್ಣ ವರದಿಯನ್ನು ಗಟ್ಟಿಯಾಗಿ ಓದಿ (ವಾಯ್ಸ್)',
    readingOutReport: 'ವರದಿಯನ್ನು ಓದಲಾಗುತ್ತಿದೆ...',
    historicalTrendsTitle: 'ಮಣ್ಣಿನೊಳಗಿನ ಕಾರ್ಬನ್ ಸಂಗ್ರಹಣೆ ಪ್ರವೃತ್ತಿಗಳು',
    past30Days: 'ಕಳೆದ 30 ದಿನಗಳು (+2.10 ಟನ್ CO2e)',
    past60Days: 'ಕಳೆದ 60 ದಿನಗಳು (+5.80 ಟನ್ CO2e)',
    past90Days: 'ಕಳೆದ 90 ದಿನಗಳು (+11.40 ಟನ್ CO2e)',
    currentStockStatus: 'ಪ್ರಸ್ತುತ ಮಣ್ಣಿನೊಳಗಿನ ಕಾರ್ಬನ್ ಸಂಗ್ರಹ ಸ್ಥಿತಿ',
    targetDeficitCounterTitle: 'ಕ್ರೆಡಿಟ್ ಗುರಿ ಕೊರತೆ ಕೌಂಟರ್',
    targetDeficitDesc: 'ನಿಮ್ಮ 15ನೇ ಕಾರ್ಬನ್ ಕ್ರೆಡಿಟ್ (₹2,500 ಮೌಲ್ಯ) ಪಡೆಯಲು ನಿಮಗೆ ಇನ್ನೂ 0.80 ಟನ್ ಕಾರ್ಬನ್ ಅಗತ್ಯವಿದೆ.',
    cumulativeEarningsTitle: 'ಒಟ್ಟು ಗಳಿಕೆ ಮತ್ತು ಅಂದಾಜುಗಳು',
    totalCreditsMinted: 'ಒಟ್ಟು ಸೃಷ್ಟಿಸಿದ ಕ್ರೆಡಿಟ್‌ಗಳು',
    totalPayoutsReceived: 'ಸ್ವೀಕರಿಸಿದ ಒಟ್ಟು UPI ಪಾವತಿಗಳು',
    upcoming90DayProjection: 'ಮುಂದಿನ 90 ದಿನಗಳ ಅಂದಾಜು ಆದಾಯ',
    askAssistantPlaceholder: 'AI ವಾಯ್ಸ್ ಅಸಿಸ್ಟೆಂಟ್‌ನನ್ನು ಕೇಳಿ (ಉದಾ. ಈ ತಿಂಗಳು ಕಾರ್ಬನ್ ಬೆಳವಣಿಗೆಯನ್ನು ಹೆಚ್ಚಿಸುವುದು ಹೇಗೆ?)...',
    askAssistantBtn: 'ಕೇಳಿ',
    speakingResponse: 'ಉತ್ತರವನ್ನು ಹೇಳಲಾಗುತ್ತಿದೆ...',

    // Page 6 Benchmark Dashboard
    benchmarkTitle: 'ಬೆಂಚ್‌ಮಾರ್ಕ್ ಹೋಲಿಕೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ (ಹಳೆಯ ವಿಧಾನ vs ಉಪಗ್ರಹ vs ನಮ್ಮ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್)',
    benchmarkSubtitle: 'ಹಳೆಯ ಪ್ರಯೋಗಾಲಯ ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ಉಪಗ್ರಹ ಡೇಟಾದೊಂದಿಗೆ ನಮ್ಮ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಹೋಲಿಕೆ.',
    readOutComparisonBtn: 'ಹೋಲಿಕೆ ವರದಿಯನ್ನು ಗಟ್ಟಿಯಾಗಿ ಓದಿ',
    readingOutComparison: 'ಹೋಲಿಕೆ ವರದಿಯನ್ನು ಓದಲಾಗುತ್ತಿದೆ...',
    colFeature: 'ಹೋಲಿಕೆ ವೈಶಿಷ್ಟ್ಯ',
    colLegacy: '🧪 ಸಾಂಪ್ರದಾಯಿಕ ಹಸ್ತಚಾಲಿತ ಲ್ಯಾಬ್ ಕೆಮಿಸ್ಟ್ರಿ',
    colSatellite: '🛰️ ಉಪಗ್ರಹ ರಿಮೋಟ್ ಸೆನ್ಸಿಂಗ್ (NDVI)',
    colOurPlatform: '⚡ ನಮ್ಮ ಮಣ್ಣಿನೊಳಗಿನ ಎಡ್ಜ್ AI ಪ್ಲಾಟ್‌ಫಾರ್ಮ್',
    costSavingsSliderTitle: 'ವೆಚ್ಚ ಉಳಿತಾಯ ಸಿಮ್ಯುಲೇಶನ್ ಕ್ಯಾಲ್ಕುಲೇಟರ್',
    landAcreageLabel: 'ಜಮೀನು ವಿಸ್ತೀರ್ಣ (ಎಕರೆ)',
    labTestingCost: 'ಸಾಂಪ್ರದಾಯಿಕ ಲ್ಯಾಬ್ ವೆಚ್ಚ',
    satelliteCost: 'ಉಪಗ್ರಹ NDVI ಶುಲ್ಕ',
    ourPlatformCost: 'ನಮ್ಮ ಎಡ್ಜ್ AI ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ವೆಚ್ಚ',
    totalMoneySaved: 'ಒಟ್ಟು ಉಳಿಸಿದ ಹಣ',
    savingsPercentage: 'ನಿವ್ವಳ ಉಳಿತಾಯ ಶೇಕಡಾವಾರು',
    explainRowBtn: 'ವಿವರಿಸಿ',
    speakingRow: 'ವಿವರಿಸಲಾಗುತ್ತಿದೆ...',

    // Page 7 Walkley-Black Chemistry Calibration
    walkleyTitle: 'ವಾಕ್ಲಿ-ಬ್ಲ್ಯಾಕ್ ರಸಾಯನಶಾಸ್ತ್ರದ ಮೂಲಕ ಕಾರ್ಬನ್ ಕ್ಯಾರಿಬ್ರೇಶನ್',
    walkleySubtitle: 'ಅಧಿಕೃತ IPCC ಮತ್ತು ICAR ಲ್ಯಾಬ್ ವಿಧಾನವನ್ನು ನಮ್ಮ ಮಣ್ಣಿನೊಳಗಿನ AI ಸೆನ್ಸರ್‌ಗಳೊಂದಿಗೆ ಸಂಯೋಜಿಸುವುದು.',
    readOutWalkleyBtn: 'ವಾಕ್ಲಿ-ಬ್ಲ್ಯಾಕ್ ವರದಿ ಓದಿ',
    readingOutWalkley: 'ವಾಕ್ಲಿ-ಬ್ಲ್ಯಾಕ್ ವರದಿ ಓದಲಾಗುತ್ತಿದೆ...',
    formulaCardTitle: '🧪 ವಾಕ್ಲಿ-ಬ್ಲ್ಯಾಕ್ ಕೆಮಿಕಲ್ ಆಕ್ಸಿಡೇಶನ್ ಸೂತ್ರ',
    calcTitle: '🧮 ಇಂಟರ್ಯಾಕ್ಟಿವ್ ವಾಕ್ಲಿ-ಬ್ಲ್ಯಾಕ್ ಟೈಟ್ರೇಶನ್ ಕ್ಯಾಲ್ಕುಲೇಟರ್',
    blankTitrationLabel: 'ಬ್ಲಾಂಕ್ ಟೈಟ್ರೇಶನ್ ಪ್ರಮಾಣ (B, mL)',
    sampleTitrationLabel: 'ಮಣ್ಣಿನ ಮಾದರಿ ಟೈಟ್ರೇಶನ್ ಪ್ರಮಾಣ (S, mL)',
    normalityLabel: 'FeSO4 ನಾರ್ಮಲಿಟಿ (N)',
    soilWeightLabel: 'ಒಣ ಮಣ್ಣಿನ ತೂಕ (W, g)',
    bulkDensityLabel: 'ಮಣ್ಣಿನ ಸಾಂದ್ರತೆ (g/cm³)',
    depthLabel: 'ಮಾದರಿ ಆಳ (cm)',
    calculatedSocPercent: 'ಲೆಕ್ಕಹಾಕಿದ ಮಣ್ಣಿನ ಜೈವಿಕ ಕಾರ್ಬನ್ (% SOC)',
    calculatedCarbonStock: 'ಒಟ್ಟು ಕಾರ್ಬನ್ ಸಂಗ್ರಹ (ಟನ್‌ಗಳು/ಹೆಕ್ಟೇರ್)',
    implementationStepsTitle: 'ನಾವು ವಾಕ್ಲಿ-ಬ್ಲ್ಯಾಕ್ ವಿಧಾನವನ್ನು ಹೇಗೆ ಅನುಷ್ಠಾನಗೊಳಿಸುತ್ತೇವೆ (4 ಹಂತಗಳು)',
    step1Title: 'ಹಂತ 1: ಪ್ರಾರಂಭಿಕ ಲ್ಯಾಬ್ ಕ್ಯಾಲಿಬ್ರೇಶನ್ (ದಿನ 0)',
    step1Desc: 'ICAR ಪ್ರಮಾಣೀಕೃತ ಲ್ಯಾಬ್‌ಗಳಲ್ಲಿ ಮಣ್ಣನ್ನು ಪರೀಕ್ಷಿಸಿ ಮೂಲ % SOC ಯನ್ನು ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ.',
    step2Title: 'ಹಂತ 2: ಎಡ್ಜ್ AI ಮಾದರಿ ತರಬೇತಿ',
    step2Desc: 'ಪರೀಕ್ಷಿತ % SOC ಯನ್ನು Random Forest ML ಮಾದರಿಗೆ ನೀಡಲಾಗುತ್ತದೆ.',
    step3Title: 'ಹಂತ 3: 24/7 ಸತತ ಸೆನ್ಸಾರ್ ಬಳಕೆ',
    step3Desc: 'ಮಣ್ಣಿನೊಳಗಿನ ಸೆನ್ಸರ್‌ಗಳು ನೈಜ-ಸಮಯದಲ್ಲಿ ಕಾರ್ಬನ್ ಅಳೆಯುತ್ತವೆ, ಲ್ಯಾಬ್ ವೆಚ್ಚವನ್ನು ಉಳಿಸುತ್ತವೆ.',
    step4Title: 'ಹಂತ 4: ವಾರ್ಷಿಕ ಆಡಿಟ್ ತಪಾಸಣೆ',
    step4Desc: 'ಕಾರ್ಪೊರೇಟ್ ಕೊಳ್ಳುವವರಿಗಾಗಿ ವರ್ಷಕ್ಕೊಮ್ಮೆ ಲ್ಯಾಬ್ ತಪಾಸಣೆ ನಡೆಸಲಾಗುತ್ತದೆ.',
    slideBullet1Title: '🧪 ಅಧಿಕೃತ ಮಾನದಂಡ ಉಲ್ಲೇಖ',
    slideBullet1Desc: 'IPCC ಮತ್ತು ICAR ವಾಕ್ಲಿ-ಬ್ಲ್ಯಾಕ್ ವಿಧಾನವನ್ನು ಪ್ರಮುಖ ಆಧಾರವಾಗಿ ಬಳಸುತ್ತದೆ.',
    slideBullet2Title: '🧮 ವೈಜ್ಞಾನಿಕ ಕ್ಯಾಲಿಬ್ರೇಶನ್ ಸಮೀಕರಣ',
    slideBullet2Desc: '% SOC = [(B - S) × N × 0.003 × 100 / W] × 1.33 ಸೂತ್ರದ ಮೂಲಕ ಲೆಕ್ಕಹಾಕುತ್ತದೆ.',
    slideBullet3Title: '🧠 ಎಡ್ಜ್ AI ಮಾದರಿ ತರಬೇತಿ',
    slideBullet3Desc: 'ESP32-S3 ML ಮಾದರಿಗೆ ಲ್ಯಾಬ್ ಡೇಟಾ ನೀಡಿ ಕಾರ್ಬನ್ ಅಂದಾಜಿಸುತ್ತದೆ.',
    slideBullet4Title: '📉 ವೆಚ್ಚ ನಷ್ಟ ಕಡಿತ',
    slideBullet4Desc: 'ಸತತ 24/7 ಸೆನ್ಸಾರ್ ನಿಗಾದ ಮೂಲಕ ಹೆಚ್ಚಿನ ವೆಚ್ಚ ಉಳಿಸುತ್ತದೆ.',
    slideBullet5Title: '📜 ಆಡಿಟರ್ ಅನುಸರಣೆ',
    slideBullet5Desc: 'ZK-SNARK ಪುರಾವೆಗಳು ಮತ್ತು ವಾರ್ಷಿಕ ಲ್ಯಾಬ್ ಪರೀಕ್ಷೆಗಳ ಸಂಯೋಜನೆ.',
  },

  UR: {
    selectLanguage: 'زبان منتخب کریں',
    hearLanguageAgain: 'اعلان دوبارہ سنیں',
    switchToEnglishQuick: 'انگریزی میں تبدیل کریں (Switch to English)',
    speakingLanguageNotice: 'زبان کی تصدیق بولی جا رہی ہے...',
    appTitle: 'کاربن سینس AI نوڈ 402',
    appSubtitle: 'AI پر مبنی زیرِ زمین کاربن اکاؤنٹنگ',
    page1Name: 'ویژن اسپلش',
    page2Name: 'ہارڈ ویئر گرڈ',
    page3Name: 'ایج AI انجن',
    page4Name: 'کمانڈ ہب',
    page5Name: 'کاربن رپورٹ',
    page6Name: 'موازنہ ڈیش بورڈ',
    page7Name: 'واکلے-بلیک کیلیبریشن',
    page8Name: 'لیبارٹری ٹیسٹنگ کا طریقہ 3D',
    page9Name: 'سیٹلائٹ سینسنگ 3D ویڈیو',
    page10Name: '3D سب-سوائل ڈیجیٹل ٹوئن',
    labVideoTitle: 'کیمسٹری سوائل ٹیسٹنگ لیب - طریقہ کار اور مالی حدود',
    labVideoSubtitle: 'مٹی کے نمونوں کا ضیاع، 105°C ڈرائینگ اوون، 20-35 دن کی تاخیر، 35% درمیانی کٹوتی اور فیلڈ بمقابلہ نمونہ کے فرق کا 3D تجزیہ۔',
    labChapter1Title: 'تباہ کن مٹی کے نمونے اور بیگز (S-0147 تا S-0426)',
    labChapter2Title: '105°C ڈرائینگ اوون اور مائیکروبیل تباہی',
    labChapter3Title: 'واکلے-بلیک کیمیائی ٹائٹریشن اسٹیشن',
    labChapter4Title: '35% کٹوتی اور بھاری مشینری کے اخراجات',
    satVideoTitle: 'سیٹلائٹ ریموٹ سینسنگ 3D ویڈیو اور آربٹل MRV',
    satVideoSubtitle: 'خلائی ملٹی اسپیکٹرل اور SAR راڈار مانیٹرنگ کو زیرِ زمین سب-سوائل ڈیجیٹل ٹوئن کے ساتھ مربوط کیا گیا۔',
    satChapter1Title: 'مداری پاس اور سن-سنکرونس LEO (705 کلومیٹر)',
    satChapter2Title: 'ملٹی اسپیکٹرل VNIR اور SWIR آپٹیکل اسکین',
    satChapter3Title: 'سنتھیٹک اپرچر راڈار (SAR) مائیکرو ویو سینسنگ',
    satChapter4Title: '60 سینٹی میٹر سب-سوائل پروب کے ساتھ زمینی تصدیق',
    twinVideoTitle: '3D سب-سوائل ڈیجیٹل ٹوئن اور ویڈیو ٹور',
    twinVideoSubtitle: 'زیرِ زمین مٹی کی تہوں، پلاٹینم بائیو-ریڈوکس سینسر اور سولر IoT کو 3D ویڈیو میں دریافت کریں۔',
    tabVideoTour: '3D سنیما ویڈیو ٹور',
    tab3DWebGL: 'انٹرایکٹو 3D WebGL ماڈل',
    tabSchematic: 'الٹرا-HD 3D خاکہ',
    chapter1Title: 'سطحی اسٹیشن اور سولر ٹیلی میٹری',
    chapter2Title: 'ہوریزون A (0-15 سینٹی میٹر): بالائی مٹی اور جڑیں',
    chapter3Title: 'ہوریزون B (15-30 سینٹی میٹر): پلاٹینم ریڈوکس پروب',
    chapter4Title: 'ہوریزون C (30-60 سینٹی میٹر): گہرا کاربن سنک',
    liveSimulation: 'فعال',
    paused: 'روک دیا گیا',
    voiceAssistant: 'AI وائس اسسٹنٹ',

    visionBanner: 'AI پر مبنی زیرِ زمین کاربن اکاؤنٹنگ: زمین کے پوشیدہ ڈیٹا کو کسان کی دولت میں تبدیل کرنا۔',
    visionSubtitle: 'ہندوستانی زراعت کے لیے مائیکروبیل الیکٹران فلو ٹریکنگ، ZK-SNARK اینکرپشن اور فوری NPCI UPI ادائیگی۔',
    initializeSystem: 'سسٹم شروع کریں',
    systemInitialized: 'سسٹم فعال اور ان لاک ہے',
    naturalRootSystem: 'قدرتی پودوں کی جڑوں کا نظام (0-30 سینٹی میٹر)',
    digitalLoraMesh: 'سبز ڈیجیٹل LoRa میش گرڈ',
    subterraneanMicrobial: 'فعال رائزوسفیئر الیکٹران ٹرانسفر (Eh mV)',
    encryptedLoraProtocol: 'ATECC608A اینکرپٹڈ LoRaWAN ڈیٹا اسٹریم',

    hardwareTitle: 'ہارڈ ویئر اور زیرِ زمین گیجٹ ٹیلی میٹری گرڈ',
    hardwareSubtitle: 'جڑوں کے زون میں پلاٹینم ریڈوکس، TDR نمی اور ESP32-S3 ایج نوڈز سے لائیو میٹرکس۔',
    resetHardware: 'ہارڈ ویئر پیرامیٹرز ری سیٹ کریں',
    simulateFluctuations: 'حقیقی وقت میں مٹی کے تغیر کی نقالی',

    edgeTitle: 'ایج AI سب-سوائل کاربن تجزیاتی انجن',
    edgeSubtitle: 'آن بورڈ ESP32-S3 رینڈم فاریسٹ ماڈل وولٹیج اور نمی کو تصدیق شدہ SOC میں تبدیل کرتا ہے۔',
    avgDailyCarbon: 'اوسط روزانہ کاربن کی مقدار',
    peakCarbonPoint: 'زیادہ سے زیادہ کاربن پوائنٹ (دوپہر 2:30)',
    lowestCarbonPoint: 'کم سے کم کاربن پوائنٹ (صبح 4:00)',
    peakCarbonDesc: 'جڑوں میں زیادہ سے زیادہ مائیکروبیل حیاتیاتی سرگرمی۔',
    lowestCarbonDesc: 'جڑوں کے زون میں رات کے وقت غیر فعال حیاتیاتی چکر۔',
    aiConversionFunnel: 'آن بورڈ ایج AI کنورژن فنل',
    rawVoltageInput: 'پلاٹینم ریڈوکس وولٹیج (mV)',
    moistureInput: 'TDR مٹی کی نمی (% VWC)',
    randomForestModel: 'ESP32-S3 رینڈم فاریسٹ ML ماڈل',
    outputCarbonTonnage: 'تصدیق شدہ کاربن ٹن وزن (ٹن/ہیکٹر)',

    commandTitle: 'انٹرایکٹو کمانڈ ہب',
    commandSubtitle: 'کاربن کریڈٹ جاری کریں، ZK پرائیویسی کی تصدیق کریں اور براہ راست UPI بینک ادائیگی حاصل کریں۔',
    module1Title: 'ماڈیول 1 | کاربن کریڈٹ کنورژن انجن',
    module1Desc: 'زیرِ زمین ٹن وزن کو کاربن کریڈٹ میں تبدیل کرنا',
    module2Title: 'ماڈیول 2 | ZK-کرپٹوگرافی پرائیویسی شیلڈ',
    module2Desc: 'زیرو نالج کاربن پروف تصدیق (Groth16 ZK-SNARK)',
    module3Title: 'ماڈیول 3 | براہ راست UPI سیٹلمنٹ گیٹ وے',
    module3Desc: 'فوری کسان والیٹ اور NPCI سیٹلمنٹ',

    trackedTonnageLabel: 'ٹریک شدہ زیرِ زمین ٹن وزن',
    mintableCreditsLabel: 'قابلِ اجرا کاربن کریڈٹس',
    equivalencyFormula: 'عالمی فارمولا: 1 کاربن کریڈٹ = 1 ٹن CO2e',
    grossRevenueValuation: 'مجموعی کریڈٹ ریونیو ویلیویشن',
    mintCreditsBtn: 'کاربن کریڈٹ جاری کریں',
    creditsMintedSuccess: 'کریڈٹس بلاک چین لیجر پر جاری ہو گئے',

    proofStatus: 'پروف کی حالت',
    proofValidated: 'پروف کی تصدیق ہو گئی',
    groth16HashLabel: 'لائیو کرپٹوگرافک ZK-SNARK پروف ہیش:',
    privacyExplanationTitle: 'ZK-کرپٹوگرافی کسان کی رازداری کا تحفظ کیسے کرتی ہے:',
    witnessMaskingDesc: 'کسان کے GPS نقاط اور زمین کے سروے نمبرز کو پوشیدہ پولی نومیلز میں تبدیل کرتی ہے۔',
    auditorComplianceDesc: 'کارپوریٹ خریدار ذاتی پیداوار یا مقام کے ریکارڈ کے بغیر ریاضیاتی ثبوت کی تصدیق کرتے ہیں۔',
    reverifyZkBtn: 'آڈیٹر نوڈز کے ساتھ ZK-پروف کی دوبارہ تصدیق کریں',

    earnedBalance: 'کل کمائی گئی رقم',
    smartContractFeeLabel: 'اسمارٹ کنٹریکٹ فنانشل سیٹلمنٹ لیجر:',
    platformFee: 'SIH کاربن ٹرسٹ پلیٹ فارم فیس (15%)',
    netPayout: 'کسان کے UPI میں خالص براہ راست ادائیگی',
    farmerUpiLabel: 'کسان کا رجسٹرڈ UPI ID:',
    withdrawUpiBtn: 'UPI میں رقم نکالیں',
    settlementHistoryTitle: 'براہ راست UPI سیٹلمنٹ ہسٹری لاگ:',

    carbonReportTitle: 'جامع کاربن اسٹاک اور ریونیو رپورٹ',
    carbonReportSubtitle: '30/60/90 دن کے زیرِ زمین کاربن کے رجحانات اور صوتی بیانیہ۔',
    readOutReportBtn: 'مکمل رپورٹ سنیں (صوتی آواز)',
    readingOutReport: 'رپورٹ بلند آواز میں سنائی جا رہی ہے...',
    historicalTrendsTitle: 'زیرِ زمین کاربن جمع ہونے کے رجحانات',
    past30Days: 'پچھلے 30 دن (+2.10 ٹن CO2e)',
    past60Days: 'پچھلے 60 دن (+5.80 ٹن CO2e)',
    past90Days: 'پچھلے 90 دن (+11.40 ٹن CO2e)',
    currentStockStatus: 'موجودہ زیرِ زمین کاربن اسٹاک کی حیثیت',
    targetDeficitCounterTitle: 'کریڈٹ ہدف کمی کا کاؤنٹر',
    targetDeficitDesc: '15ویں کاربن کریڈٹ (قیمت ₹2,500) کے لیے آپ کو مزید 0.80 ٹن کاربن درکار ہے۔',
    cumulativeEarningsTitle: 'مجموعی کمائی اور تخمینے',
    totalCreditsMinted: 'کل جاری کردہ کریڈٹس',
    totalPayoutsReceived: 'کل موصول شدہ UPI ادائیگیاں',
    upcoming90DayProjection: 'آئندہ 90 دنوں کی متوقع آمدنی کا تخمینہ',
    askAssistantPlaceholder: 'AI وائس اسسٹنٹ سے پوچھیں (مثلاً اس ماہ کاربن گروتھ ریٹ کیسے بڑھایا جائے؟)...',
    askAssistantBtn: 'AI سے پوچھیں',
    speakingResponse: 'AI جواب بول رہا ہے...',

    benchmarkTitle: 'روایتی لیبز، سیٹلائٹس بمقابلہ کاربن سینس کا موازنہ',
    benchmarkSubtitle: 'معلوم کریں کہ ہمارا زیرِ زمین سینسر لیب کے اخراجات کو 90% کیسے کم کرتا ہے اور سیٹلائٹ کے اندھے پن کو ختم کرتا ہے۔',
    readOutComparisonBtn: 'مکمل موازنہ سنیں (صوتی آواز)',
    readingOutComparison: 'موازنہ بلند آواز میں سنایا جا رہا ہے...',
    colFeature: 'تکنیکی خصوصیت',
    colLegacy: 'روایتی کور سیمپلنگ لیبز',
    colSatellite: 'صرف سیٹلائٹ ریموٹ سینسنگ',
    colOurPlatform: 'کاربن سینس سب-سوائل پلیٹ فارم',
    costSavingsSliderTitle: 'کسان کے اخراجات کی بچت کا انٹرایکٹو کیلکولیٹر',
    landAcreageLabel: 'زرعی اراضی کا رقبہ (ایکڑ میں):',
    labTestingCost: 'سالانہ لیب ٹیسٹنگ لاگت:',
    satelliteCost: 'سالانہ سیٹلائٹ ماڈلنگ لاگت:',
    ourPlatformCost: 'ہماری سالانہ IoT فیس:',
    totalMoneySaved: 'کل سالانہ بچت:',
    savingsPercentage: 'کسان کے اخراجات میں 89% بچت',
    explainRowBtn: 'وضاحت سنیں',
    speakingRow: 'وضاحت کی جا رہی ہے...',

    walkleyTitle: 'واکلے-بلیک کیمسٹری کے ذریعے کاربن کیلیبریشن',
    walkleySubtitle: 'سرکاری IPCC اور ICAR لیب کے طریقہ کار کو ہمارے زیرِ زمین AI سینسرز کے ساتھ ہم آہنگ کرنا۔',
    readOutWalkleyBtn: 'واکلے-بلیک رپورٹ سنیں',
    readingOutWalkley: 'واکلے-بلیک رپورٹ سنائی جا رہی ہے...',
    formulaCardTitle: '🧪 واکلے-بلیک کیمیکل آکسیڈیشن فارمولا',
    calcTitle: '🧮 انٹرایکٹو واکلے-بلیک ٹائٹریشن کیلکولیٹر',
    blankTitrationLabel: 'بلینک ٹائٹریشن والیوم (B, mL)',
    sampleTitrationLabel: 'مٹی کے نمونے کا ٹائٹریشن والیوم (S, mL)',
    normalityLabel: 'FeSO4 نارمیلٹی (N)',
    soilWeightLabel: 'خشک مٹی کا وزن (W, g)',
    bulkDensityLabel: 'مٹی کی کثافت (g/cm³)',
    depthLabel: 'نمونے کی گہرائی (cm)',
    calculatedSocPercent: 'حساب شدہ مٹی کا نامیاتی کاربن (% SOC)',
    calculatedCarbonStock: 'کل کاربن اسٹاک (ٹن/ہیکٹر)',
    implementationStepsTitle: 'ہم واکلے-بلیک طریقہ کار کو کیسے نافذ کرتے ہیں (4 مراحل)',
    step1Title: 'مرحلہ 1: ابتدائی لیب کیلیبریشن (دن 0)',
    step1Desc: 'ICAR سے تصدیق شدہ لیبز میں مٹی کی جانچ کر کے بنیادی % SOC کا تعین کیا جاتا ہے۔',
    step2Title: 'مرحلہ 2: ایج AI ماڈل ٹریننگ',
    step2Desc: 'جانچ شدہ % SOC کو آن بورڈ Random Forest ML ماڈل کو دیا جاتا ہے۔',
    step3Title: 'مرحلہ 3: 24/7 مسلسل سینسر کا استعمال',
    step3Desc: 'زیرِ زمین سینسرز حقیقی وقت میں کاربن کی پیمائش کرتے ہیں، لیب کے اخراجات بچاتے ہیں۔',
    step4Title: 'مرحلہ 4: سالانہ آڈٹ کی جانچ',
    step4Desc: 'کارپوریٹ خریداروں کے لیے سال میں ایک بار لیب ٹیسٹ کر کے تصدیق کی جاتی ہے۔',
    slideBullet1Title: '🧪 سرکاری معیار کا حوالہ',
    slideBullet1Desc: 'IPCC اور ICAR واکلے-بلیک طریقہ کار کو بنیادی معیار مانتے ہیں۔',
    slideBullet2Title: '🧮 سائنسی کیلیبریشن مساوات',
    slideBullet2Desc: '% SOC = [(B - S) × N × 0.003 × 100 / W] × 1.33 فارمولے سے پیمائش۔',
    slideBullet3Title: '🧠 ایج AI ماڈل ٹریننگ',
    slideBullet3Desc: 'ESP32-S3 ML ماڈل کو لیب ڈیٹا دے کر ریڈوکس وولٹیج کو کاربن سے جوڑتا ہے۔',
    slideBullet4Title: '📉 اخراجات اور نقصان میں کمی',
    slideBullet4Desc: 'مسلسل 24/7 سینسر مانیٹرنگ کے ذریعے لیب کے بھاری اخراجات سے نجات۔',
    slideBullet5Title: '📜 آڈیٹر کی تعمیل',
    slideBullet5Desc: 'ZK-SNARK ثبوت اور سالانہ لیب ٹیسٹ کو یکجا کرنے والا ہائبرڈ تصدیقی نظام۔',
  },
};
