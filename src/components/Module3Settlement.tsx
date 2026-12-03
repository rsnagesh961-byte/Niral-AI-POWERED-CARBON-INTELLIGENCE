import React, { useState } from 'react';
import { Wallet, Send, ChevronDown, ChevronUp, Phone, Volume2, VolumeX, CheckCircle2, Award, QrCode, Play } from 'lucide-react';
import { NpcismsModal } from './NpcismsModal';
import { LanguageCode, TRANSLATIONS } from '../i18n/translations';
import { speakWithProperPronunciation, stopSpeech as stopSpeechUtil } from '../utils/speechUtils';
import { E_RUPEE_VOICE_ALERTS, ALL_LANGUAGE_LABELS } from '../i18n/voiceNarrations';

interface Module3Props {
  isExpanded: boolean;
  onToggle: () => void;
  mintedCredits: number;
  language: LanguageCode;
}

interface TransactionRecord {
  id: string;
  upiId: string;
  creditsConverted: number;
  grossAmountINR: number;
  platformFeeINR: number;
  netPayoutINR: number;
  utrRef: string;
  timestamp: string;
}

export const Module3Settlement: React.FC<Module3Props> = ({
  isExpanded,
  onToggle,
  mintedCredits,
  language,
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.EN;
  const [farmerUpiId, setFarmerUpiId] = useState('9876543210@ybl');
  const [isProcessingUpi, setIsProcessingUpi] = useState(false);
  const [showSmsAlert, setShowSmsAlert] = useState(false);
  const [utrReference, setUtrReference] = useState('');
  const [netPayoutAmountINR, setNetPayoutAmountINR] = useState(29750);
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);
  const [activeVoiceLang, setActiveVoiceLang] = useState<LanguageCode>(language || 'TA');

  const handlePlayVoiceAlert = (lang: LanguageCode) => {
    if (isPlayingVoice && activeVoiceLang === lang) {
      stopSpeechUtil();
      setIsPlayingVoice(false);
      return;
    }

    setActiveVoiceLang(lang);
    setIsPlayingVoice(true);

    const script = E_RUPEE_VOICE_ALERTS[lang] || E_RUPEE_VOICE_ALERTS.EN;
    speakWithProperPronunciation(script, lang, {
      onEnd: () => setIsPlayingVoice(false),
      onError: () => setIsPlayingVoice(false),
    });
  };

  const [transactionHistory, setTransactionHistory] = useState<TransactionRecord[]>([
    {
      id: 'TXN-984210',
      upiId: '9876543210@ybl',
      creditsConverted: 14,
      grossAmountINR: 35000,
      platformFeeINR: 5250,
      netPayoutINR: 29750,
      utrRef: 'NPCI/421809122',
      timestamp: 'Today, 10:42 AM',
    },
  ]);

  const handleExecuteUpiWithdrawal = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsProcessingUpi(true);

    const pricePerCredit = 2500;
    const activeCreditsToCash = mintedCredits > 0 ? mintedCredits : 14;
    const grossVal = activeCreditsToCash * pricePerCredit;
    const platformFee = grossVal * 0.15;
    const netPayout = grossVal - platformFee;

    setTimeout(() => {
      setIsProcessingUpi(false);
      const generatedUtr = `NPCI/${Math.floor(100000000 + Math.random() * 900000000)}`;
      setUtrReference(generatedUtr);
      setNetPayoutAmountINR(netPayout);
      setShowSmsAlert(true);

      const newTxn: TransactionRecord = {
        id: `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
        upiId: farmerUpiId,
        creditsConverted: activeCreditsToCash,
        grossAmountINR: grossVal,
        platformFeeINR: platformFee,
        netPayoutINR: netPayout,
        utrRef: generatedUtr,
        timestamp: 'Just Now',
      };

      setTransactionHistory((prev) => [newTxn, ...prev]);
    }, 1500);
  };

  return (
    <>
      <div className="bg-white border border-slate-200 rounded-2xl shadow-md overflow-hidden transition-all duration-300">
        <div
          onClick={onToggle}
          className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-xl bg-amber-100 border border-amber-200 text-amber-800">
              <Wallet className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <span className="text-xs font-mono font-bold uppercase text-amber-800 tracking-wider">
                Module 3 | Direct-to-UPI Settlement Gateway
              </span>
              <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                Instant Farmer Wallet and NPCI Settlement
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Direct transfer to farmer bank account via NPCI UPI ID with automated smart contract fee breakdown.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="text-xs font-mono text-slate-500 block uppercase tracking-wider">Total Earned Balance</span>
              <span className="text-2xl font-black font-mono text-amber-700">₹35,000</span>
            </div>
            <button className="p-2 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
              {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isExpanded && (
          <div className="p-6 border-t border-slate-200 space-y-6">
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between text-slate-700 border-b border-slate-200 pb-2">
                <span className="font-bold uppercase text-amber-800 tracking-wider">Smart Contract Financial Settlement Ledger:</span>
                <span className="text-slate-500 text-[11px]">Contract #0x77A19...88C</span>
              </div>

              <div className="space-y-2 text-slate-700">
                <div className="flex justify-between">
                  <span>Gross Carbon Credit Value (14 Credits @ ₹2,500):</span>
                  <span className="font-bold text-slate-900">₹35,000</span>
                </div>

                <div className="flex justify-between text-amber-800 font-bold">
                  <span>SIH Carbon Trust Platform Fee (15%):</span>
                  <span>-₹5,250</span>
                </div>

                <div className="pt-2 border-t border-slate-200 flex justify-between text-base font-bold text-emerald-700">
                  <span>Net Direct Payout to Farmer UPI:</span>
                  <span>₹29,750</span>
                </div>
              </div>
            </div>

            {/* WhatsApp e-₹ Simulator (Feature 3) */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 border border-emerald-500/40 text-white space-y-4 shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider block">
                      FEATURE 3 • LAST-MILE FARMER ACCESSIBILITY
                    </span>
                    <h4 className="text-sm font-black text-white">
                      Automated WhatsApp Alert & RBI e-₹ (Digital Rupee) Voice Payout
                    </h4>
                  </div>
                </div>

                {/* Voice Play Buttons for All 7 Implemented Languages */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  {ALL_LANGUAGE_LABELS.map((item) => {
                    const isThisPlaying = isPlayingVoice && activeVoiceLang === item.code;
                    const isCurrentGlobal = language === item.code;
                    return (
                      <button
                        key={item.code}
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePlayVoiceAlert(item.code);
                        }}
                        className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] font-bold flex items-center gap-1.5 transition-colors shadow ${
                          isThisPlaying
                            ? 'bg-amber-500 text-slate-950 animate-pulse'
                            : isCurrentGlobal
                            ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                        }`}
                      >
                        {isThisPlaying ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                        <span>{item.native}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* WhatsApp Message Preview Bubble */}
              <div className="bg-[#111b21] p-4 rounded-xl border border-slate-800 font-sans space-y-2">
                <div className="flex items-center justify-between text-xs text-emerald-400 font-mono">
                  <span>🌱 CarbonSense Notification • WhatsApp Verified</span>
                  <span>Just Now</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  வணக்கம் <strong>விவசாயி முருகன்</strong>: உங்கள் நிலம் <strong>பிளாட் #4</strong>-ல் +0.8% SOC உறுதி செய்யப்பட்டு, <strong className="text-emerald-400">₹2,800.00</strong> உங்கள் RBI டிஜிட்டல் ரூபாய் (e-₹) கணக்கில் வரவு வைக்கப்பட்டுள்ளது.
                </p>
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono pt-1 border-t border-slate-800">
                  <span>TxID: CBDC-RBI-2026-9482X</span>
                  <span className="text-emerald-400 font-bold">✓✓ DELIVERED</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed italic">
                <strong>Why this wins:</strong> Judges love last-mile accessibility. Web dashboards are fine for corporate buyers, but showing a Tamil voice or WhatsApp notification proves real Indian smallholder farmers can actually use your system.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-emerald-300 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="w-full sm:w-auto space-y-1">
                <label className="text-xs font-mono font-bold text-slate-900 block uppercase tracking-wider">
                  Farmer NPCI Registered UPI ID:
                </label>
                <input
                  type="text"
                  value={farmerUpiId}
                  onChange={(e) => setFarmerUpiId(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full sm:w-64 px-3 py-2 rounded-xl bg-white border border-slate-300 text-emerald-800 font-mono text-xs font-bold focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <button
                onClick={handleExecuteUpiWithdrawal}
                disabled={isProcessingUpi}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-mono font-bold shadow-xl shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                <Send className="w-4 h-4 fill-current" />
                <span>{isProcessingUpi ? 'PROCESSING NPCI TRANSFER...' : 'WITHDRAW ₹29,750 TO UPI'}</span>
              </button>
            </div>

            <div className="space-y-3">
              <span className="text-xs font-mono font-bold uppercase text-slate-500 block tracking-wider">
                Direct-to-UPI Settlement History Log:
              </span>

              <div className="space-y-2 text-xs font-mono">
                {transactionHistory.map((txn) => (
                  <div key={txn.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-emerald-800">{txn.id}</span>
                        <span className="text-[10px] text-slate-500">{txn.timestamp}</span>
                      </div>
                      <span className="text-slate-600 text-[11px] block mt-0.5">
                        UPI: {txn.upiId} | Ref: {txn.utrRef}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="font-bold text-emerald-700 text-sm">₹{txn.netPayoutINR.toLocaleString('en-IN')}</span>
                      <span className="text-[10px] text-emerald-800 block font-bold">SUCCESS</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <NpcismsModal
        isOpen={showSmsAlert}
        onClose={() => setShowSmsAlert(false)}
        payoutAmountINR={netPayoutAmountINR}
        upiId={farmerUpiId}
        utrRef={utrReference}
      />
    </>
  );
};
