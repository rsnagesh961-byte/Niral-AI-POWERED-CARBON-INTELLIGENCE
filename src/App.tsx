import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { VisionSplash } from './components/VisionSplash';
import { HardwareGrid } from './components/HardwareGrid';
import { EdgeEngine } from './components/EdgeEngine';
import { CommandHub } from './components/CommandHub';
import { CarbonReport } from './components/CarbonReport';
import { BenchmarkDashboard } from './components/BenchmarkDashboard';
import { WalkleyBlackCalibration } from './components/WalkleyBlackCalibration';
import { LabTesting3DVideo } from './components/LabTesting3DVideo';
import { SatelliteSensing3DVideo } from './components/SatelliteSensing3DVideo';
import { SubSoil3DModel } from './components/SubSoil3DModel';
import { VoiceAssistantModal } from './components/VoiceAssistantModal';
import { JudgePitchToolkitModal } from './components/JudgePitchToolkitModal';
import { INITIAL_HARDWARE_COMPONENTS } from './data/mockTelemetry';
import { HardwareComponent } from './types';
import { LanguageCode } from './i18n/translations';
import { LanguageQuickBar } from './components/LanguageQuickBar';

export default function App() {
  const [activePage, setActivePage] = useState<number>(1);
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  
  // Persistent Multi-Language state with fallback
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem('carbonx_app_language');
      if (saved && ['EN', 'TA', 'HI', 'UR', 'TE', 'ML', 'KN'].includes(saved)) {
        return saved as LanguageCode;
      }
    } catch {}
    return 'EN';
  });

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('carbonx_app_language', lang);
    } catch {}
  };

  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState<boolean>(false);
  const [isPitchToolkitOpen, setIsPitchToolkitOpen] = useState<boolean>(false);

  // Hardware Components State
  const [hardwareList, setHardwareList] = useState<HardwareComponent[]>(INITIAL_HARDWARE_COMPONENTS);

  // Live Calculated State
  const [currentSocTonnage, setCurrentSocTonnage] = useState<number>(42.5); // T/Ha
  const [mintedCreditsCount, setMintedCreditsCount] = useState<number>(14);

  // Live Telemetry Fluctuation Simulator
  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      setHardwareList((prevList) =>
        prevList.map((comp) => {
          if (comp.id === 'redox-probe') {
            const currentVoltage = comp.rawTelemetry.voltageMV || 342.8;
            const delta = (Math.random() - 0.48) * 1.5; // Slight drift
            const newVoltage = Number((currentVoltage + delta).toFixed(1));
            return {
              ...comp,
              valueDisplay: `+${newVoltage}`,
              rawTelemetry: {
                ...comp.rawTelemetry,
                voltageMV: newVoltage,
                param2: `Substrate Redox (Eh): +${newVoltage} mV`,
              },
            };
          }
          if (comp.id === 'tdr-moisture') {
            const currentVwc = 28.4 + (Math.random() - 0.5) * 0.2;
            return {
              ...comp,
              valueDisplay: `${currentVwc.toFixed(1)}% / 24.2°C`,
            };
          }
          return comp;
        })
      );
    }, 2500);

    return () => clearInterval(interval);
  }, [isSimulating]);

  // Unlock system handler from Page 1
  const handleInitializeSystem = () => {
    setIsUnlocked(true);
    setActivePage(2); // Jump to Hardware Grid on tap
  };

  // Hardware parameter updater
  const handleUpdateComponentValue = (id: string, delta: number) => {
    setHardwareList((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          if (id === 'redox-probe') {
            const newV = Number(((c.rawTelemetry.voltageMV || 342.8) + delta).toFixed(1));
            return {
              ...c,
              valueDisplay: `+${newV}`,
              rawTelemetry: {
                ...c.rawTelemetry,
                voltageMV: newV,
                param2: `Substrate Redox (Eh): +${newV} mV`,
              },
            };
          }
          if (id === 'tdr-moisture') {
            const newM = Number((28.4 + delta).toFixed(1));
            return {
              ...c,
              valueDisplay: `${newM}% / 24.2°C`,
            };
          }
        }
        return c;
      })
    );
  };

  // Recalibrate hardware
  const handleResetHardware = () => {
    setHardwareList(INITIAL_HARDWARE_COMPONENTS);
  };

  // Extract live redox & moisture for Edge AI page
  const redoxComp = hardwareList.find((c) => c.id === 'redox-probe');
  const liveVoltageMV = redoxComp?.rawTelemetry.voltageMV || 342.8;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-500 selection:text-white flex flex-col justify-between">
      
      {/* Top Header Navbar */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        isUnlocked={isUnlocked}
        language={language}
        setLanguage={setLanguage}
        isSimulating={isSimulating}
        setIsSimulating={setIsSimulating}
        onOpenVoiceAssistant={() => setIsVoiceModalOpen(true)}
        onOpenJudgeToolkit={() => setIsPitchToolkitOpen(true)}
      />

      {/* Main Page View Switcher */}
      <main className="flex-1">
        {activePage === 1 && (
          <VisionSplash
            onInitialize={handleInitializeSystem}
            isUnlocked={isUnlocked}
            language={language}
          />
        )}

        <div className={activePage === 2 ? 'block' : 'hidden'}>
          <LabTesting3DVideo
            language={language}
            liveVoltageMV={liveVoltageMV}
            liveMoisturePercent={28.4}
            currentSocTonnage={currentSocTonnage}
            onNavigateToSlide={(page) => setActivePage(page)}
            isActive={activePage === 2}
          />
        </div>

        {activePage === 3 && (
          <SatelliteSensing3DVideo
            language={language}
            liveVoltageMV={liveVoltageMV}
            liveMoisturePercent={28.4}
            currentSocTonnage={currentSocTonnage}
            onNavigateToSlide={(page) => setActivePage(page)}
          />
        )}

        <div className={activePage === 4 ? 'block' : 'hidden'}>
          <SubSoil3DModel
            language={language}
            liveVoltageMV={liveVoltageMV}
            liveMoisturePercent={28.4}
            currentSocTonnage={currentSocTonnage}
            onNavigateToSlide={(page) => setActivePage(page)}
            isActive={activePage === 4}
          />
        </div>

        {activePage === 5 && (
          <CarbonReport
            language={language}
            onOpenVoiceAssistant={() => setIsVoiceModalOpen(true)}
          />
        )}

        {activePage === 6 && (
          <BenchmarkDashboard language={language} />
        )}

        {activePage === 7 && (
          <WalkleyBlackCalibration
            language={language}
            onNavigateTo3D={() => setActivePage(2)}
          />
        )}

        {activePage === 8 && (
          <HardwareGrid
            components={hardwareList}
            onUpdateComponentValue={handleUpdateComponentValue}
            onResetHardware={handleResetHardware}
            language={language}
            onNavigateTo3D={() => setActivePage(2)}
          />
        )}

        {activePage === 9 && (
          <EdgeEngine
            currentSocTonnage={currentSocTonnage}
            liveVoltageMV={liveVoltageMV}
            liveMoisturePercent={28.4}
            language={language}
          />
        )}

        {activePage === 10 && (
          <CommandHub
            currentSocTonnage={14.2}
            onUpdateMintedCredits={(count) => setMintedCreditsCount(count)}
            language={language}
            mintedCredits={mintedCreditsCount}
          />
        )}
      </main>

      {/* AI Voice Assistant Modal */}
      <VoiceAssistantModal
        isOpen={isVoiceModalOpen}
        onClose={() => setIsVoiceModalOpen(false)}
        language={language}
        setLanguage={setLanguage}
      />

      {/* Live Verification Suite Modal */}
      <JudgePitchToolkitModal
        isOpen={isPitchToolkitOpen}
        onClose={() => setIsPitchToolkitOpen(false)}
        language={language}
      />

      {/* Persistent Floating Language Quick Bar with Voice Confirmation & Hear Again */}
      <LanguageQuickBar
        language={language}
        setLanguage={setLanguage}
      />

      {/* Global Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-4 px-4 text-center text-xs text-slate-400 font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>CarbonSense Sub-Soil Architecture • ATECC608A ECDSA P-256 Signed</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <span>ESP32-S3 Edge AI</span>
            <span>•</span>
            <span>LoRaWAN Mesh IN865</span>
            <span>•</span>
            <span>NPCI Direct UPI</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
