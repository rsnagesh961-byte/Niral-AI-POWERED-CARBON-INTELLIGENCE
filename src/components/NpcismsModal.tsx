import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, ShieldCheck } from 'lucide-react';

interface NpcismsModalProps {
  isOpen: boolean;
  onClose: () => void;
  payoutAmountINR: number;
  upiId: string;
  utrRef: string;
}

export const NpcismsModal: React.FC<NpcismsModalProps> = ({
  isOpen,
  onClose,
  payoutAmountINR,
  upiId,
  utrRef,
}) => {
  if (!isOpen) return null;

  const formattedAmount = payoutAmountINR.toLocaleString('en-IN');

  return (
    <AnimatePresence>
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4 pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, y: -40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -40, scale: 0.9 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="relative bg-white border-2 border-emerald-500 rounded-2xl p-4 shadow-2xl text-slate-900 overflow-hidden"
        >
          {/* Top Banner Indicator */}
          <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded bg-emerald-600 text-white">
                <MessageSquare className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-mono font-bold text-emerald-800 uppercase tracking-wider">
                NPCI Banking Instant Alert • 500123
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1 rounded text-slate-400 hover:text-slate-900 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* SMS Body */}
          <div className="space-y-2">
            <p className="text-sm font-bold text-emerald-800 leading-snug">
              INR {formattedAmount} credited to your UPI ID ({upiId}) via SIH Carbon Trust.
            </p>

            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-[11px] space-y-1 text-slate-700">
              <div className="flex justify-between">
                <span className="text-slate-500">Transaction Ref (UTR):</span>
                <span className="font-bold text-emerald-800">{utrRef}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Payment Gateway:</span>
                <span>NPCI Direct UPI Switch</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Available Bank Balance:</span>
                <span className="font-bold text-slate-900">INR 42,890.00</span>
              </div>
            </div>
          </div>

          {/* Footer Badge */}
          <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between text-[10px] font-mono text-slate-500">
            <span className="flex items-center gap-1 text-emerald-800 font-bold">
              <ShieldCheck className="w-3 h-3 text-emerald-600" /> SIH Direct Carbon Settlement Validated
            </span>
            <span>Just Now</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
