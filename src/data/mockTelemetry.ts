import { HardwareComponent, DiurnalCarbonPoint } from '../types';

export const INITIAL_HARDWARE_COMPONENTS: HardwareComponent[] = [
  {
    id: 'redox-probe',
    name: 'Platinum Redox (E_h) Probe',
    icon: 'Zap',
    category: 'sensor',
    status: 'active',
    valueDisplay: '+342.8',
    unit: 'mV',
    description: 'Measures subterranean microbial electron flux (mV) in the active root zone to track real-time biological carbon activity.',
    technicalSpecs: {
      'Electrode Type': 'Pure Sub-surface Platinum Wire (99.99%)',
      'Measurement Range': '-500 mV to +800 mV',
      'Sampling Rate': '10 Hz continuous burst',
      'Root Depth': '30 cm subterranean root zone',
      'Redox State': 'Oxidized Aerobic Sub-surface Zone'
    },
    rawTelemetry: {
      param1: 'Electron Flux: 12.4 µA/cm²',
      param2: 'Substrate Redox (Eh): +342.8 mV',
      signalQuality: 98,
      voltageMV: 342.8,
      lastSyncedSec: 2
    },
    circuitPinout: 'ADC1_CH0 (GPIO 36) -> High-Z OpAmp Buffer -> Platinum Electrode'
  },
  {
    id: 'tdr-moisture',
    name: 'TDR Moisture & Temp Sensor',
    icon: 'Droplets',
    category: 'sensor',
    status: 'active',
    valueDisplay: '28.4% / 24.2°C',
    unit: 'VWC / Temp',
    description: 'Measures volumetric soil water content and root-zone temperature to mathematically normalize raw redox readings.',
    technicalSpecs: {
      'Sensing Tech': 'High-Frequency Time Domain Reflectometry (TDR)',
      'Dielectric Permittivity (ε_r)': '18.23',
      'Temp Accuracy': '±0.1°C High-precision thermistor',
      'Soil Texture Calibration': 'Silt-Clay-Loam Matrix',
      'Normalization Vector': 'Salinity & Dielectric Compensated'
    },
    rawTelemetry: {
      param1: 'Volumetric Water Content: 28.4%',
      param2: 'Sub-soil Temp: 24.2°C',
      signalQuality: 96,
      lastSyncedSec: 1
    },
    circuitPinout: 'RS485 Modbus RTU (GPIO 17 TX / GPIO 16 RX) -> TDR Probe'
  },
  {
    id: 'esp32-edge-ai',
    name: 'ESP32-S3 Edge AI Unit',
    icon: 'Cpu',
    category: 'compute',
    status: 'active',
    valueDisplay: '4.2 ms / 240 MHz',
    unit: 'Inference',
    description: 'Executes local Machine Learning regression models to process voltage data and calculate Soil Organic Carbon (SOC) density.',
    technicalSpecs: {
      'Microcontroller': 'Espressif ESP32-S3 Dual-Core LX7 @ 240MHz',
      'AI Acceleration': 'Vector Instructions for Neural/RF Math',
      'Deployed Model': 'Quantized Random Forest C-Code (50 Trees)',
      'RAM / Flash': '8MB PSRAM / 16MB Flash',
      'Inference Latency': '4.18 ms local edge compute'
    },
    rawTelemetry: {
      param1: 'CPU Load: 14.2%',
      param2: 'SOC Density Model: Active',
      signalQuality: 100,
      lastSyncedSec: 0
    },
    circuitPinout: 'Dual Core LX7, Vector Unit Enabled, Direct I2C/SPI Sensor Bus'
  },
  {
    id: 'atecc608a-crypto',
    name: 'ATECC608A Crypto Chip',
    icon: 'Lock',
    category: 'crypto',
    status: 'synced',
    valueDisplay: 'ECDSA P-256',
    unit: 'Hardware Key',
    description: 'Encrypts and signs hardware data with unique private keys to prevent data tampering at the sensor level.',
    technicalSpecs: {
      'Hardware Engine': 'Microchip ATECC608A Secure Element',
      'Encryption Standards': 'ECDSA P-256, SHA-256, AES-128',
      'Key Storage': 'Hardware Vault with Tamper Resistance',
      'Packet Attestation': 'Hardware-Root-of-Trust Signed',
      'Anti-Tamper': 'Sub-surface Mesh & Power Monitor Protection'
    },
    rawTelemetry: {
      param1: 'Private Key Slot 0: Provisioned & Locked',
      param2: 'Signature Status: Verified (Valid)',
      signalQuality: 100,
      lastSyncedSec: 3
    },
    circuitPinout: 'I2C Address 0x60 (SDA GPIO 21 / SCL GPIO 22)'
  },
  {
    id: 'lora-mesh-node',
    name: 'LoRaWAN / ESP-NOW Mesh Node',
    icon: 'Radio',
    category: 'mesh',
    status: 'active',
    valueDisplay: '865 MHz / -94 dBm',
    unit: 'Mesh Signal',
    description: 'Transmits encrypted data packets across kilometers of rural terrain without needing cellular internet.',
    technicalSpecs: {
      'Frequency Band': 'IN865 (865-867 MHz India Band)',
      'Spreading Factor': 'SF7 / 125 kHz Bandwidth',
      'Transmit Power': '+20 dBm (100 mW)',
      'Mesh Protocol': 'ESP-NOW Local Mesh + LoRaWAN Gateway Uplink',
      'Range': 'Up to 15.4 km Line-of-Sight'
    },
    rawTelemetry: {
      param1: 'RSSI: -94 dBm | SNR: +9.8 dB',
      param2: 'Packet Delivery Ratio: 99.98%',
      signalQuality: 92,
      lastSyncedSec: 2
    },
    circuitPinout: 'SPI Interface (SCK 18, MISO 19, MOSI 23, CS 5) -> SX1262 LoRa Transceiver'
  },
  {
    id: 'lifepo4-solar',
    name: 'LiFePO4 Solar Module & Battery',
    icon: 'Sun',
    category: 'power',
    status: 'active',
    valueDisplay: '3.32 V / 94%',
    unit: 'Solar Power',
    description: 'Delivers uninterrupted 24/7/365 independent power to the subterranean sensing grid.',
    technicalSpecs: {
      'Battery Chemistry': 'Lithium Iron Phosphate (LiFePO4 3.2V 6000mAh)',
      'Solar Panel': '5.5V 3W Monocrystalline Sub-surface Mount',
      'Power Consumption': '45 mW Idle / 180 mW Transmit',
      'Autonomy Duration': '42 continuous sunless rain days',
      'Cycle Life': '3000+ Charge/Discharge Cycles'
    },
    rawTelemetry: {
      param1: 'Solar Output: +1.82 W',
      param2: 'System Draw: 42 mW',
      signalQuality: 97,
      lastSyncedSec: 1
    },
    circuitPinout: 'MPPT Solar Charger CN3801 -> LiFePO4 Cell Protection PCB -> LDO 3.3V Regulator'
  },
  {
    id: 'ip67-casing',
    name: 'IP67 Waterproof Enclosure',
    icon: 'ShieldAlert',
    category: 'casing',
    status: 'active',
    valueDisplay: 'IP67 Sealed',
    unit: 'Sub-soil Shield',
    description: 'Protects microcontrollers and battery circuitry from soil moisture, corrosion, and heavy agricultural machinery.',
    technicalSpecs: {
      'Housing Material': 'UV-Resistant Reinforced Polycarbonate',
      'Sealing Standard': 'IP67 Hermetic O-Ring Seal (1m Submersion)',
      'Internal Humidity': '18% RH (Silica Desiccant Coated)',
      'Mechanical Rating': 'IK08 Impact Rated against Tillage Equipment',
      'Corrosion Resistance': 'Sub-soil Acid & Alkali Proof'
    },
    rawTelemetry: {
      param1: 'Casing Temperature: 25.1°C',
      param2: 'Moisture Ingress Sensor: 0.0% (Secured)',
      signalQuality: 100,
      lastSyncedSec: 5
    },
    circuitPinout: 'Internal Humidity & Pressure Sensor (BMP280 I2C) Monitoring Internal Enclosure Cavity'
  },
  {
    id: 'subsoil-3d-station',
    name: '3D Sub-Soil Station & Video Tour',
    icon: 'Video',
    category: 'casing',
    status: 'active',
    valueDisplay: '1080p MP4',
    unit: '3D Twin Tour',
    description: 'Cinematic 3D render & live video flythrough showing dual-depth root-zone sensing (0–5 cm vs 15–30 cm) and subsoil strata.',
    technicalSpecs: {
      'Video Render': '1080p H.264 60fps MP4 Walkthrough',
      'Dual-Depth Contacts': '0–5 cm Topsoil + 15–30 cm Subterranean Bio-Redox',
      'Twin Model Engine': 'Three.js Spatial WebGL + Live Video Flythrough',
      'Protection Standard': 'IP67 Submersible Waterproof + Anti-Fouling Probe',
      'Autonomous Loop': 'Edge Telemetry HUD + 4-Language Voiceover Narration'
    },
    rawTelemetry: {
      param1: 'Video Tour: /videos/subsoil_3d_tour.mp4',
      param2: '3D Render: /images/subsoil_3d_render.jpg',
      signalQuality: 100,
      voltageMV: 342.8,
      lastSyncedSec: 0
    },
    circuitPinout: 'Sub-soil Strata (0-60cm) -> Twin Simulation Engine -> MP4 Flythrough Feed'
  }
];

export const DIURNAL_24H_DATA: DiurnalCarbonPoint[] = [
  { time: '00:00', hour: 0, socDensity: 41.2, redoxMV: 310, moistureVwc: 29.5, microbialActivity: 35, temperatureC: 21.0 },
  { time: '02:00', hour: 2, socDensity: 40.4, redoxMV: 295, moistureVwc: 29.8, microbialActivity: 28, temperatureC: 20.2 },
  { time: '04:00', hour: 4, socDensity: 39.8, redoxMV: 280, moistureVwc: 30.1, microbialActivity: 20, temperatureC: 19.5, eventLabel: '📉 Lowest Carbon Storage Point (Dormant Respiration)', isLowest: true },
  { time: '06:00', hour: 6, socDensity: 40.5, redoxMV: 305, moistureVwc: 29.9, microbialActivity: 32, temperatureC: 20.1 },
  { time: '08:00', hour: 8, socDensity: 41.8, redoxMV: 330, moistureVwc: 29.2, microbialActivity: 52, temperatureC: 21.8 },
  { time: '10:00', hour: 10, socDensity: 43.1, redoxMV: 355, moistureVwc: 28.6, microbialActivity: 74, temperatureC: 23.5 },
  { time: '12:00', hour: 12, socDensity: 44.8, redoxMV: 380, moistureVwc: 27.8, microbialActivity: 89, temperatureC: 25.4 },
  { time: '14:30', hour: 14.5, socDensity: 46.9, redoxMV: 412, moistureVwc: 26.9, microbialActivity: 100, temperatureC: 26.8, eventLabel: '📈 Peak Carbon Storage Point (Thermal Activity & Root Exudation)', isPeak: true },
  { time: '16:00', hour: 16, socDensity: 45.6, redoxMV: 390, moistureVwc: 27.3, microbialActivity: 85, temperatureC: 26.1 },
  { time: '18:00', hour: 18, socDensity: 44.0, redoxMV: 365, moistureVwc: 28.0, microbialActivity: 68, temperatureC: 24.5 },
  { time: '20:00', hour: 20, socDensity: 42.8, redoxMV: 340, moistureVwc: 28.7, microbialActivity: 50, temperatureC: 23.1 },
  { time: '22:00', hour: 22, socDensity: 41.9, redoxMV: 325, moistureVwc: 29.1, microbialActivity: 40, temperatureC: 22.0 },
];

export const CORPORATE_AUDITORS = [
  { name: 'ITC Agro Division', icon: 'Leaf', verifiedCount: '1,420 Tonnes', status: 'Approved Node' },
  { name: 'Tata Sustainability Group', icon: 'Building2', verifiedCount: '3,850 Tonnes', status: 'Approved Node' },
  { name: 'Reliance New Energy Trust', icon: 'Zap', verifiedCount: '5,200 Tonnes', status: 'Approved Node' },
  { name: 'Mahindra Agri Solutions', icon: 'Tractor', verifiedCount: '2,100 Tonnes', status: 'Approved Node' },
];
