export interface HardwareComponent {
  id: string;
  name: string;
  icon: string;
  category: 'sensor' | 'compute' | 'crypto' | 'mesh' | 'power' | 'casing';
  status: 'active' | 'synced' | 'warning' | 'calibrating';
  valueDisplay: string;
  unit: string;
  description: string;
  technicalSpecs: Record<string, string>;
  rawTelemetry: {
    param1: string;
    param2: string;
    signalQuality: number;
    voltageMV?: number;
    lastSyncedSec: number;
  };
  circuitPinout?: string;
}

export interface DiurnalCarbonPoint {
  time: string;
  hour: number;
  socDensity: number; // Tonnes / Ha
  redoxMV: number; // mV
  moistureVwc: number; // %
  microbialActivity: number; // % relative activity
  temperatureC: number;
  eventLabel?: string;
  isPeak?: boolean;
  isLowest?: boolean;
}

export interface CarbonCreditState {
  currentSocTonnage: number; // e.g. 42.5 T/Ha or 14.2 mintable in current batch
  totalHectares: number;
  totalSocTracked: number;
  mintableCredits: number;
  marketPricePerCreditINR: number; // ₹2,500
  mintedHistoryCount: number;
  creditPermanenceYears: number;
}

export interface ZkProofState {
  isVerified: boolean;
  lastProofHash: string;
  proofGenerationMs: number;
  auditorList: string[];
  publicInputs: {
    totalTonnage: number;
    proofTimestamp: string;
    merkleRoot: string;
  };
  privateWitness: {
    maskedGpsCoordinates: string;
    landRecordId: string;
    farmerIdentityHash: string;
  };
}

export interface SettlementTransaction {
  id: string;
  timestamp: string;
  creditsMinted: number;
  grossAmountINR: number;
  platformFeeINR: number;
  netPayoutINR: number;
  upiId: string;
  utrRef: string;
  status: 'PENDING' | 'SUCCESS' | 'FAILED';
}
