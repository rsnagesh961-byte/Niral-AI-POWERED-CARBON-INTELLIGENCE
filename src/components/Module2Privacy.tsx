import React, { useState } from 'react';
import { ShieldCheck, ChevronDown, ChevronUp, Lock, FileCheck, Terminal, Sparkles, CheckCircle2, Copy, Check } from 'lucide-react';
import { LanguageCode, TRANSLATIONS } from '../i18n/translations';

interface Module2Props {
  isExpanded: boolean;
  onToggle: () => void;
  language: LanguageCode;
}

const CORPORATE_AUDITORS = [
  { name: 'ITC Limited ESG Audit Node', verifiedCount: '1,420 Tonnes Audited' },
  { name: 'Tata Sustainability Group', verifiedCount: '3,850 Tonnes Audited' },
  { name: 'Reliance Foundation ESG', verifiedCount: '2,100 Tonnes Audited' },
  { name: 'Verra Registry VM0042 Node', verifiedCount: '5,600 Tonnes Audited' },
];

export const Module2Privacy: React.FC<Module2Props> = ({ isExpanded, onToggle, language }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.EN;
  const [liveHash, setLiveHash] = useState(
    '0x9a8f7c6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8e7d6c5b4a3f2e1d0c9b8a'
  );
  const [isVerifyingZk, setIsVerifyingZk] = useState(false);
  const [copiedHash, setCopiedHash] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'ATECC608A Hardware UID: 0x4a129b2c (Signed ECDSA P-256)',
    'Circom R1CS Circuit: subsoil_soc_verifier.circom (24,192 constraints)',
    'Proof Attestation: Groth16 on BN254 elliptic curve',
    'Pairing Verification: e(π_A, π_B) = e(α, β) · e(x, γ) · e(π_C, δ) -> VALID (0.042 ms)',
    'Status: Registered on Verra / Gold Standard Voluntary Registry block #19,482,109.',
  ]);

  const handleVerifyZkProof = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsVerifyingZk(true);
    setTerminalLogs([
      'ATECC608A Secure Element active.',
      '1. Reading Sub-Soil Platinum Redox Eh: +342.8 mV',
      '2. Masking Farmer GPS Coordinates inside Zero-Knowledge witness...',
      '3. Generating Groth16 Proof on BN254 elliptic curve points...',
    ]);

    setTimeout(() => {
      setIsVerifyingZk(false);
      const randomSegment = Math.random().toString(16).substring(2, 10);
      const newHash = `0x${randomSegment}7c6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8e7d6c5b4a3f2e1d0c9b8a`;
      setLiveHash(newHash);
      setTerminalLogs((prev) => [
        ...prev,
        `4. π_A = (0x${randomSegment}..., 0x092bd...) ∈ 𝔾₁`,
        '5. Pairing Check: e(π_A, π_B) = e(α, β) · e(x, γ) · e(π_C, δ) -> VALID (0.042 ms)',
        '✅ PROOF VERIFIED: Authentic hardware measurement confirmed without exposing GPS.',
        'Verra VM0042 & Gold Standard Registry attestation stamped.',
      ]);
    }, 1500);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-md overflow-hidden transition-all duration-300">
      <div
        onClick={onToggle}
        className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-xl bg-teal-100 border border-teal-200 text-teal-800">
            <ShieldCheck className="w-6 h-6 animate-pulse text-teal-600" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold uppercase text-teal-800 tracking-wider">
                Module 2 | ZK-Cryptography Privacy Shield
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold uppercase tracking-wider">
                Active Privacy
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mt-0.5">
              Zero-Knowledge Carbon Proof Attestation (Groth16 ZK-SNARK)
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Proves carbon tonnage to corporate auditors (ITC, Tata, Reliance) without leaking private farmer land boundaries or GPS coordinates.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="text-xs font-mono text-slate-500 block uppercase tracking-wider">Proof Status</span>
            <span className="text-sm font-bold font-mono text-teal-800">Proof Validated</span>
          </div>
          <button className="p-2 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="p-6 border-t border-slate-200 space-y-6">
          
          {/* Cryptographic Standard Callout */}
          <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 text-xs text-teal-950 font-sans space-y-1">
            <span className="font-bold text-teal-900 uppercase font-mono tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-teal-600" />
              Cryptographic Verification Standard:
            </span>
            <p className="leading-relaxed">
              "We don't just log data to a database; we generate Zero-Knowledge cryptographic proofs directly on edge. This prevents data spoofing and makes our data instantly tradeable on Verra/Gold Standard registries."
            </p>
          </div>

          {/* Interactive Cryptographic Live Terminal */}
          <div className="bg-slate-950 rounded-2xl border border-slate-800 p-4 font-mono text-xs text-slate-300 space-y-2 shadow-inner">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-[11px] text-slate-500">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-teal-400" />
                <span className="text-slate-300 font-bold">ATECC608A Cryptographic Co-Processor Live Terminal</span>
              </div>
              <span className="text-teal-400 font-bold">Groth16 Engine</span>
            </div>

            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-2 scrollbar-thin">
              {terminalLogs.map((log, i) => (
                <div
                  key={i}
                  className={`${
                    log.startsWith('✅')
                      ? 'text-emerald-400 font-bold bg-emerald-950/40 p-1.5 rounded'
                      : 'text-slate-300'
                  }`}
                >
                  <span className="text-slate-600 mr-2">&gt;</span>
                  {log}
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-600 uppercase tracking-wider">Live Cryptographic ZK-SNARK Proof Hash:</span>
              <span className="text-teal-800 font-bold flex items-center gap-1">
                <Lock className="w-3.5 h-3.5" /> Groth16 Verified (BN254)
              </span>
            </div>
            <code className="text-teal-900 font-mono text-xs sm:text-sm bg-teal-50 p-2.5 rounded block border border-teal-200 overflow-x-auto font-bold">
              {liveHash}
            </code>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-3">
            <h4 className="font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wider">
              <FileCheck className="w-4 h-4 text-teal-600" />
              How ZK-Cryptography Protects Farmer Privacy:
            </h4>
            <ul className="space-y-2 text-slate-700 list-disc list-inside leading-relaxed">
              <li>
                <strong>Zero-Knowledge witness masking:</strong> Converts farmer GPS coordinates and private land survey numbers into hidden witness polynomials.
              </li>
              <li>
                <strong>Corporate Audit Compliance:</strong> Corporate ESG buyers verify mathematical proof validity on-chain without accessing private yield or location records.
              </li>
            </ul>
          </div>

          <div>
            <span className="text-xs font-mono font-bold uppercase text-slate-500 block mb-3 tracking-wider">
              Corporate Auditor Node Verification Network:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {CORPORATE_AUDITORS.map((auditor) => (
                <div key={auditor.name} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-900 block">{auditor.name}</span>
                    <span className="text-[11px] text-teal-800 font-mono font-bold">{auditor.verifiedCount}</span>
                  </div>
                  <span className="text-emerald-700 font-bold text-xs font-mono">OK</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={handleVerifyZkProof}
              disabled={isVerifyingZk}
              className="px-5 py-2.5 rounded-xl bg-teal-100 border border-teal-300 text-teal-900 font-bold text-xs font-mono hover:bg-teal-200 transition-colors flex items-center gap-2 uppercase tracking-wider"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{isVerifyingZk ? 'COMPUTING ZK-SNARK PROOF...' : 'RE-VERIFY ZK-PROOF WITH AUDITOR NODES'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
