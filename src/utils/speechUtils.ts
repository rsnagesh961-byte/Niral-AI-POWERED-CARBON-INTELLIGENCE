import { LanguageCode } from '../i18n/translations';

// Supported Female Voice Models as requested: Vega, Nova, Ursa, Eclipse, Capella, Lyra
export type FemaleVoiceModel = 'Nova' | 'Vega' | 'Ursa' | 'Eclipse' | 'Capella' | 'Lyra';

export interface FemaleVoiceProfile {
  id: FemaleVoiceModel;
  displayName: string;
  tone: string;
  description: string;
  pitch: number;
  rate: number;
}

export const FEMALE_VOICE_MODELS: Record<FemaleVoiceModel, FemaleVoiceProfile> = {
  Nova: {
    id: 'Nova',
    displayName: 'Nova (Warm & Energetic)',
    tone: 'Bright, energetic & warm female voice',
    description: 'Natural conversational cadence with high clarity and clear syllable enunciation.',
    pitch: 1.15,
    rate: 0.94,
  },
  Vega: {
    id: 'Vega',
    displayName: 'Vega (Smooth & Empathetic)',
    tone: 'Smooth, friendly & empathetic female voice',
    description: 'Warm agricultural advisor tone, balanced and melodic pacing.',
    pitch: 1.10,
    rate: 0.92,
  },
  Ursa: {
    id: 'Ursa',
    displayName: 'Ursa (Authoritative & Crisp)',
    tone: 'Authoritative, clear & confident female voice',
    description: 'Crisp analytical precision, ideal for scientific and MRV telemetry data.',
    pitch: 1.05,
    rate: 0.95,
  },
  Eclipse: {
    id: 'Eclipse',
    displayName: 'Eclipse (Tech & Concise)',
    tone: 'Modern, crisp & tech-forward female voice',
    description: 'Ultra-low latency feel, concise delivery with high treble clarity.',
    pitch: 1.20,
    rate: 0.96,
  },
  Capella: {
    id: 'Capella',
    displayName: 'Capella (Gentle & Patient)',
    tone: 'Gentle, melodic & patient female voice',
    description: 'Soft and reassuring cadence, perfect for comprehensive carbon reports.',
    pitch: 1.18,
    rate: 0.90,
  },
  Lyra: {
    id: 'Lyra',
    displayName: 'Lyra (Articulate & Professional)',
    tone: 'Articulate, executive & professional female voice',
    description: 'Executive scientific articulation with balanced tonal resonance.',
    pitch: 1.12,
    rate: 0.93,
  },
};

// Default female voice model
export const DEFAULT_FEMALE_VOICE: FemaleVoiceModel = 'Nova';

// Mapping language codes to official BCP 47 language tags
export const LANGUAGE_SPEECH_TAGS: Record<LanguageCode, string> = {
  EN: 'en-IN',
  TA: 'ta-IN',
  HI: 'hi-IN',
  UR: 'ur-IN',
  TE: 'te-IN',
  ML: 'ml-IN',
  KN: 'kn-IN',
};

// Available Voices Cache
let cachedVoices: SpeechSynthesisVoice[] = [];

export function initVoices(callback?: (voices: SpeechSynthesisVoice[]) => void) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }

  const update = () => {
    cachedVoices = window.speechSynthesis.getVoices();
    if (callback) callback(cachedVoices);
  };

  update();
  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = update;
  }
}

// Explicit male voice blacklist to ensure the assistant NEVER uses Western male voices (David, Mark, etc.)
// NOTE: Indian voices like Valluvar (Tamil) or Ravi (Hindi) are explicitly allowed when that language is requested!
const MALE_VOICE_BLACKLIST = [
  'david',
  'microsoft david',
  'david desktop',
  'mark',
  'george',
  'richard',
  'james',
  'guy',
  'stefan',
  'paul',
];

// Check if a voice is an unwanted male voice
function isMaleVoice(voice: SpeechSynthesisVoice): boolean {
  const name = voice.name.toLowerCase();
  for (const maleName of MALE_VOICE_BLACKLIST) {
    if (name.includes(maleName) && !name.includes('female')) {
      return true;
    }
  }
  return false;
}

// Preferred female voice keywords across platforms (Windows, macOS, iOS, Android, ChromeOS)
const FEMALE_VOICE_KEYWORDS = [
  'female',
  'nova',
  'vega',
  'ursa',
  'eclipse',
  'capella',
  'lyra',
  'zira',
  'heera',
  'swara',
  'kalpana',
  'pallavi',
  'samantha',
  'victoria',
  'karen',
  'moira',
  'fiona',
  'tessa',
  'veena',
  'priya',
  'ananya',
  'natural',
  'google',
];

/**
 * Check if the user's browser/system currently has a native voice installed for this language.
 */
export function hasNativeVoice(lang: LanguageCode): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  const voices = cachedVoices.length > 0 ? cachedVoices : window.speechSynthesis.getVoices();
  const targetTag = LANGUAGE_SPEECH_TAGS[lang] || 'en-IN';
  const langPrefix = targetTag.split('-')[0].toLowerCase();
  return voices.some((v) => {
    const vLang = v.lang.toLowerCase().replace('_', '-');
    return vLang === targetTag.toLowerCase() || vLang.startsWith(langPrefix);
  });
}

// Play crisp audio feedback chime using Web Audio API (instant acoustic confirmation on any device)
export function playLanguageChime(type: 'switch' | 'english' = 'switch') {
  try {
    if (typeof window === 'undefined') return;
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'sine';
    osc2.type = 'triangle';

    if (type === 'english') {
      // Ascending crisp chime for English return: 523Hz (C5) -> 659Hz (E5) -> 784Hz (G5) -> 1046Hz (C6)
      osc1.frequency.setValueAtTime(523.25, now);
      osc1.frequency.exponentialRampToValueAtTime(659.25, now + 0.08);
      osc1.frequency.exponentialRampToValueAtTime(783.99, now + 0.16);
      osc2.frequency.setValueAtTime(1046.5, now + 0.16);
    } else {
      // Warm welcoming two-tone switch chime: 440Hz (A4) -> 554Hz (C#5) -> 659Hz (E5)
      osc1.frequency.setValueAtTime(440, now);
      osc1.frequency.exponentialRampToValueAtTime(554.37, now + 0.1);
      osc2.frequency.setValueAtTime(659.25, now + 0.1);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.36);
    osc2.stop(now + 0.36);
  } catch (e) {
    // Ignore audio autoplay restrictions gracefully
  }
}

// Find the best female voice matching the target language and requested female voice profile
export function getBestVoice(
  lang: LanguageCode,
  voiceModel: FemaleVoiceModel = DEFAULT_FEMALE_VOICE
): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }

  const voices = cachedVoices.length > 0 ? cachedVoices : window.speechSynthesis.getVoices();
  const targetTag = LANGUAGE_SPEECH_TAGS[lang] || 'en-IN';
  const langPrefix = targetTag.split('-')[0].toLowerCase();
  const modelKeyword = voiceModel.toLowerCase();

  // 1. Language-matching voices (checking targetTag or prefix, e.g., 'ta' for Tamil)
  const matchingLangVoices = voices.filter((v) => {
    const vLang = v.lang.toLowerCase().replace('_', '-');
    return vLang === targetTag.toLowerCase() || vLang.startsWith(langPrefix);
  });

  if (matchingLangVoices.length > 0) {
    // 1a. Try to find a voice that specifically matches the requested female voice model name
    const modelMatch = matchingLangVoices.find((v) => v.name.toLowerCase().includes(modelKeyword));
    if (modelMatch) return modelMatch;

    // 1b. Try to find an explicitly female voice in the target language
    const femaleMatch = matchingLangVoices.find((v) =>
      FEMALE_VOICE_KEYWORDS.some((kw) => v.name.toLowerCase().includes(kw))
    );
    if (femaleMatch) return femaleMatch;

    // 1c. Any voice in target language (including Valluvar for Tamil or Ravi for Hindi)
    // Hearing native Tamil pronunciation is vital and far superior to falling back to an English voice!
    return matchingLangVoices[0];
  }

  // 2. If no voice in target language exists, find a high-quality female English voice for phonetic readout
  const englishVoices = voices.filter((v) => {
    const vLang = v.lang.toLowerCase().replace('_', '-');
    return vLang.startsWith('en') && !isMaleVoice(v);
  });

  const modelMatch = englishVoices.find((v) => v.name.toLowerCase().includes(modelKeyword));
  if (modelMatch) return modelMatch;

  const femaleEnglishMatch = englishVoices.find((v) =>
    FEMALE_VOICE_KEYWORDS.some((kw) => v.name.toLowerCase().includes(kw))
  );
  if (femaleEnglishMatch) return femaleEnglishMatch;

  if (englishVoices.length > 0) return englishVoices[0];

  return voices.length > 0 ? voices[0] : null;
}

// Format and cleanse text specifically to guarantee natural Tamil pronunciation
export function formatTextForTamilSpeech(text: string): string {
  let cleaned = text;

  cleaned = cleaned.replace(/\*\*(.*?)\*\*/g, '$1');
  cleaned = cleaned.replace(/\*(.*?)\*/g, '$1');
  cleaned = cleaned.replace(/__(.*?)__/g, '$1');
  cleaned = cleaned.replace(/_(.*?)_/g, '$1');
  cleaned = cleaned.replace(/`{1,3}(.*?)`{1,3}/g, '$1');
  cleaned = cleaned.replace(/^#+\s+/gm, '');
  cleaned = cleaned.replace(/^[-*•]\s+/gm, '');
  cleaned = cleaned.replace(/^\d+\.\s+/gm, '');
  cleaned = cleaned.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, ' ');

  cleaned = cleaned.replace(/₹\s*([\d,]+)/g, '$1 ரூபாய் ');
  cleaned = cleaned.replace(/([\d,]+)\s*₹/g, '$1 ரூபாய் ');
  cleaned = cleaned.replace(/([\d.]+)\s*%/g, '$1 சதவீதம் ');
  cleaned = cleaned.replace(/%/g, ' சதவீதம் ');

  cleaned = cleaned.replace(/\bUPI\b/gi, 'யு.பி.ஐ');
  cleaned = cleaned.replace(/\bAI\b/gi, 'ஏ.ஐ');
  cleaned = cleaned.replace(/\bSOC\b/gi, 'மண் கரிம கார்பன்');
  cleaned = cleaned.replace(/\bpH\b/g, 'பி.ஹெச்');
  cleaned = cleaned.replace(/\bt\/ha\b/gi, 'டன் ஒரு ஹெக்டேருக்கு');
  cleaned = cleaned.replace(/\bT\/Ha\b/gi, 'டன் ஒரு ஹெக்டேருக்கு');
  cleaned = cleaned.replace(/\bha\b/gi, 'ஹெக்டேர்');
  cleaned = cleaned.replace(/\bkg\b/gi, 'கிலோ');
  cleaned = cleaned.replace(/\btonnes?\b/gi, 'டன்');
  cleaned = cleaned.replace(/\bmV\b/gi, 'மில்லிவோல்ட்');
  cleaned = cleaned.replace(/\bLoRaWAN\b/gi, 'லோராவான்');
  cleaned = cleaned.replace(/\bLoRa\b/gi, 'லோரா');
  cleaned = cleaned.replace(/\bATECC608A\b/gi, 'பாதுகாப்பு சிப்');
  cleaned = cleaned.replace(/\bECDSA\b/gi, 'டிஜிட்டல் கையொப்பம்');
  cleaned = cleaned.replace(/\bTDR\b/gi, 'மண் ஈரப்பதம் சென்சார்');
  cleaned = cleaned.replace(/\bNPCI\b/gi, 'என்.பி.சி.ஐ');
  cleaned = cleaned.replace(/\bINR\b/gi, 'ரூபாய்');
  cleaned = cleaned.replace(/\bcarbon credits?\b/gi, 'கார்பன் கிரெடிட்');

  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  return cleaned;
}

// Format and cleanse text specifically for Urdu pronunciation
export function formatTextForUrduSpeech(text: string): string {
  let cleaned = text;
  cleaned = cleaned.replace(/\*\*(.*?)\*\*/g, '$1');
  cleaned = cleaned.replace(/\*(.*?)\*/g, '$1');
  cleaned = cleaned.replace(/`{1,3}(.*?)`{1,3}/g, '$1');
  cleaned = cleaned.replace(/^#+\s+/gm, '');
  cleaned = cleaned.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, ' ');

  cleaned = cleaned.replace(/₹\s*([\d,]+)/g, '$1 روپے ');
  cleaned = cleaned.replace(/([\d,]+)\s*₹/g, '$1 روپے ');
  cleaned = cleaned.replace(/([\d.]+)\s*%/g, '$1 فیصد ');
  cleaned = cleaned.replace(/%/g, ' فیصد ');

  cleaned = cleaned.replace(/\bUPI\b/gi, 'یو پی آئی');
  cleaned = cleaned.replace(/\bAI\b/gi, 'اے آئی');
  cleaned = cleaned.replace(/\bSOC\b/gi, 'مٹی کا نامیاتی کاربن');
  cleaned = cleaned.replace(/\bt\/ha\b/gi, 'ٹن فی ہیکٹر');
  cleaned = cleaned.replace(/\bT\/Ha\b/gi, 'ٹن فی ہیکٹر');
  cleaned = cleaned.replace(/\bmV\b/gi, 'ملی وولٹ');
  cleaned = cleaned.replace(/\bcarbon credits?\b/gi, 'کاربن کریڈٹ');

  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  return cleaned;
}

// Format and cleanse text specifically for Hindi pronunciation
export function formatTextForHindiSpeech(text: string): string {
  let cleaned = text;
  cleaned = cleaned.replace(/\*\*(.*?)\*\*/g, '$1');
  cleaned = cleaned.replace(/\*(.*?)\*/g, '$1');
  cleaned = cleaned.replace(/`{1,3}(.*?)`{1,3}/g, '$1');
  cleaned = cleaned.replace(/^#+\s+/gm, '');
  cleaned = cleaned.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, ' ');

  cleaned = cleaned.replace(/₹\s*([\d,]+)/g, '$1 रुपये ');
  cleaned = cleaned.replace(/([\d,]+)\s*₹/g, '$1 रुपये ');
  cleaned = cleaned.replace(/([\d.]+)\s*%/g, '$1 प्रतिशत ');
  cleaned = cleaned.replace(/%/g, ' प्रतिशत ');

  cleaned = cleaned.replace(/\bUPI\b/gi, 'यूपीआई');
  cleaned = cleaned.replace(/\bAI\b/gi, 'एआई');
  cleaned = cleaned.replace(/\bSOC\b/gi, 'मृदा जैविक कार्बन');
  cleaned = cleaned.replace(/\bt\/ha\b/gi, 'टन प्रति हेक्टेयर');
  cleaned = cleaned.replace(/\bT\/Ha\b/gi, 'टन प्रति हेक्टेयर');
  cleaned = cleaned.replace(/\bmV\b/gi, 'मिलीवोल्ट');
  cleaned = cleaned.replace(/\bcarbon credits?\b/gi, 'कार्बन क्रेडिट');

  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  return cleaned;
}

// Format and cleanse text specifically for Telugu pronunciation
export function formatTextForTeluguSpeech(text: string): string {
  let cleaned = text;
  cleaned = cleaned.replace(/\*\*(.*?)\*\*/g, '$1');
  cleaned = cleaned.replace(/\*(.*?)\*/g, '$1');
  cleaned = cleaned.replace(/`{1,3}(.*?)`{1,3}/g, '$1');
  cleaned = cleaned.replace(/^#+\s+/gm, '');
  cleaned = cleaned.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, ' ');

  cleaned = cleaned.replace(/₹\s*([\d,]+)/g, '$1 రూపాయలు ');
  cleaned = cleaned.replace(/([\d,]+)\s*₹/g, '$1 రూపాయలు ');
  cleaned = cleaned.replace(/([\d.]+)\s*%/g, '$1 శాతం ');
  cleaned = cleaned.replace(/%/g, ' శాతం ');

  cleaned = cleaned.replace(/\bUPI\b/gi, 'యూపీఐ');
  cleaned = cleaned.replace(/\bAI\b/gi, 'ఏఐ');
  cleaned = cleaned.replace(/\bSOC\b/gi, 'నేల సేంద్రీయ కార్బన్');
  cleaned = cleaned.replace(/\bt\/ha\b/gi, 'టన్ను హెక్టారుకు');
  cleaned = cleaned.replace(/\bT\/Ha\b/gi, 'టన్ను హెక్టారుకు');
  cleaned = cleaned.replace(/\bmV\b/gi, 'మిల్లీవోల్ట్');
  cleaned = cleaned.replace(/\bcarbon credits?\b/gi, 'కార్బన్ క్రెడిట్');

  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  return cleaned;
}

// Format and cleanse text specifically for Malayalam pronunciation
export function formatTextForMalayalamSpeech(text: string): string {
  let cleaned = text;
  cleaned = cleaned.replace(/\*\*(.*?)\*\*/g, '$1');
  cleaned = cleaned.replace(/\*(.*?)\*/g, '$1');
  cleaned = cleaned.replace(/`{1,3}(.*?)`{1,3}/g, '$1');
  cleaned = cleaned.replace(/^#+\s+/gm, '');
  cleaned = cleaned.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, ' ');

  cleaned = cleaned.replace(/₹\s*([\d,]+)/g, '$1 രൂപ ');
  cleaned = cleaned.replace(/([\d,]+)\s*₹/g, '$1 രൂപ ');
  cleaned = cleaned.replace(/([\d.]+)\s*%/g, '$1 ശതമാനം ');
  cleaned = cleaned.replace(/%/g, ' ശതമാനം ');

  cleaned = cleaned.replace(/\bUPI\b/gi, 'യു.പി.ഐ');
  cleaned = cleaned.replace(/\bAI\b/gi, 'എ.ഐ');
  cleaned = cleaned.replace(/\bSOC\b/gi, 'മണ്ണിലെ ജൈവ കാർബൺ');
  cleaned = cleaned.replace(/\bt\/ha\b/gi, 'ടൺ പെർ ഹെക്ടർ');
  cleaned = cleaned.replace(/\bT\/Ha\b/gi, 'ടൺ പെർ ഹെക്ടർ');
  cleaned = cleaned.replace(/\bmV\b/gi, 'മില്ലിവോൾട്ട്');
  cleaned = cleaned.replace(/\bcarbon credits?\b/gi, 'കാർബൺ ക്രെഡിറ്റ്');

  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  return cleaned;
}

// Format and cleanse text specifically for Kannada pronunciation
export function formatTextForKannadaSpeech(text: string): string {
  let cleaned = text;
  cleaned = cleaned.replace(/\*\*(.*?)\*\*/g, '$1');
  cleaned = cleaned.replace(/\*(.*?)\*/g, '$1');
  cleaned = cleaned.replace(/`{1,3}(.*?)`{1,3}/g, '$1');
  cleaned = cleaned.replace(/^#+\s+/gm, '');
  cleaned = cleaned.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, ' ');

  cleaned = cleaned.replace(/₹\s*([\d,]+)/g, '$1 ರೂಪಾಯಿ ');
  cleaned = cleaned.replace(/([\d,]+)\s*₹/g, '$1 ರೂಪಾಯಿ ');
  cleaned = cleaned.replace(/([\d.]+)\s*%/g, '$1 ಶೇಕಡಾ ');
  cleaned = cleaned.replace(/%/g, ' ಶೇಕಡಾ ');

  cleaned = cleaned.replace(/\bUPI\b/gi, 'ಯು.ಪಿ.ಐ');
  cleaned = cleaned.replace(/\bAI\b/gi, 'ಎ.ಐ');
  cleaned = cleaned.replace(/\bSOC\b/gi, 'ಮಣ್ಣಿನ ಸಾವಯವ ಇಂಗಾಲ');
  cleaned = cleaned.replace(/\bt\/ha\b/gi, 'ಟನ್ ಪ್ರತಿ ಹೆಕ್ಟೇರ್');
  cleaned = cleaned.replace(/\bT\/Ha\b/gi, 'ಟನ್ ಪ್ರತಿ ಹೆಕ್ಟೇರ್');
  cleaned = cleaned.replace(/\bmV\b/gi, 'ಮಿಲ್ಲಿವೋಲ್ಟ್');
  cleaned = cleaned.replace(/\bcarbon credits?\b/gi, 'ಕಾರ್ಬನ್ ಕ್ರೆಡಿಟ್');

  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  return cleaned;
}

export interface LanguageAnnouncementConfig {
  nativeSpoken: string;
  phoneticSpoken: string;
  nameInLanguage: string;
  englishLabel: string;
  againLabel: string;
  spoken: string; // for backward compatibility
}

// Official vocal announcements triggered immediately upon language change
export const LANGUAGE_CHANGE_ANNOUNCEMENTS: Record<LanguageCode, LanguageAnnouncementConfig> = {
  EN: {
    nativeSpoken: 'Language switched to English. CarbonX sub-soil carbon accounting and telemetry are ready.',
    phoneticSpoken: 'Language switched to English. CarbonX sub-soil carbon accounting and telemetry are ready.',
    nameInLanguage: 'English',
    englishLabel: 'English',
    againLabel: '🔊 Hear Again',
    spoken: 'Language switched to English. CarbonX sub-soil carbon accounting and telemetry are ready.',
  },
  TA: {
    nativeSpoken: 'மொழி தமிழுக்கு மாற்றப்பட்டது. கார்பன்சென்ஸ் மண் கரிம கார்பன் மற்றும் சென்சார் கணக்கீடு தயார்.',
    phoneticSpoken: 'Mozhi Thamizhukku maatrapattadhu. CarbonSense Tamil mode activated. Sub-soil telemetry ready.',
    nameInLanguage: 'தமிழ்',
    englishLabel: 'Tamil',
    againLabel: '🔊 மீண்டும் கேளுங்கள்',
    spoken: 'மொழி தமிழுக்கு மாற்றப்பட்டது. கார்பன்சென்ஸ் மண் கரிம கார்பன் மற்றும் சென்சார் கணக்கீடு தயார்.',
  },
  HI: {
    nativeSpoken: 'भाषा हिंदी में बदल दी गई है। कार्बनसेंस मृदा कार्बन और टेलीमेट्री प्रणाली तैयार है।',
    phoneticSpoken: 'Bhasha Hindi mein badal di gayi hai. CarbonSense mridha carbon telemetry pranaali taiyaar hai.',
    nameInLanguage: 'हिंदी',
    englishLabel: 'Hindi',
    againLabel: '🔊 फिर से सुनें',
    spoken: 'भाषा हिंदी में बदल दी गई है। कार्बनसेंस मृदा कार्बन और टेलीमेट्री प्रणाली तैयार है।',
  },
  UR: {
    nativeSpoken: 'زبان اردو میں تبدیل کر دی گئی ہے۔ کاربن سینس مٹی کی پیمائش کا نظام تیار ہے۔',
    phoneticSpoken: 'Zabaan Urdu mein tabdeel kar di gayi hai. CarbonSense matti ki paimaaish ka nizaam tayyar hai.',
    nameInLanguage: 'اردو',
    englishLabel: 'Urdu',
    againLabel: '🔊 دوبارہ سنیں',
    spoken: 'زبان اردو میں تبدیل کر دی گئی ہے۔ کاربن سینس مٹی کی پیمائش کا نظام تیار ہے۔',
  },
  TE: {
    nativeSpoken: 'భాష తెలుగులోకి మార్చబడింది. కార్బన్‌సెన్స్ నేల కార్బన్ మరియు టెలిమెట్రీ సిద్ధంగా ఉంది.',
    phoneticSpoken: 'Bhasha Teluguloki maarchabadindi. CarbonSense nela carbon mariyu telemetry siddhamga vundi.',
    nameInLanguage: 'తెలుగు',
    englishLabel: 'Telugu',
    againLabel: '🔊 మళ్లీ వినండి',
    spoken: 'భాష తెలుగులోకి మార్చబడింది. కార్బన్‌సెన్స్ నేల కార్బన్ మరియు టెలిమెట్రీ సిద్ధంగా ఉంది.',
  },
  ML: {
    nativeSpoken: 'ഭാഷ മലയാളത്തിലേക്ക് മാറ്റി. കാർബൺസെൻസ് മണ്ണ് കാർബൺ അക്കൗണ്ടിംഗ് സംവിധാനം തയ്യാറാണ്.',
    phoneticSpoken: 'Bhasha Malayalathilekku maatti. CarbonSense mannu carbon accounting samvidhaanam thayaaraanu.',
    nameInLanguage: 'മലയാളം',
    englishLabel: 'Malayalam',
    againLabel: '🔊 വീണ്ടും കേൾക്കുക',
    spoken: 'ഭാഷ മലയാളത്തിലേക്ക് മാറ്റി. കാർബൺസെൻസ് മണ്ണ് കാർബൺ അക്കൗണ്ടിംഗ് സംവിധാനം തയ്യാറാണ്.',
  },
  KN: {
    nativeSpoken: 'ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ. ಕಾರ್ಬನ್‌ಸೆನ್ಸ್ ಮಣ್ಣಿನ ಇಂಗಾಲ ಲೆಕ್ಕಪರಿಶೋಧನೆ ಸಿದ್ಧವಾಗಿದೆ.',
    phoneticSpoken: 'Bhasheyannu Kannadakke badalisalaagide. CarbonSense mannina ingaala lekkaparishodhane siddhavaagide.',
    nameInLanguage: 'ಕನ್ನಡ',
    englishLabel: 'Kannada',
    againLabel: '🔊 ಮತ್ತೊಮ್ಮೆ ಕೇಳಿ',
    spoken: 'ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ. ಕಾರ್ಬನ್‌ಸೆನ್ಸ್ ಮಣ್ಣಿನ ಇಂಗಾಲ ಲೆಕ್ಕಪರಿಶೋಧನೆ ಸಿದ್ಧವಾಗಿದೆ.',
  },
};

// Play audio announcement when user switches language
export function playLanguageChangeAnnouncement(
  lang: LanguageCode,
  options?: {
    voiceModel?: FemaleVoiceModel;
    onStart?: () => void;
    onEnd?: () => void;
  }
) {
  // 1. Play immediate pleasant acoustic confirmation chime
  playLanguageChime(lang === 'EN' ? 'english' : 'switch');

  const config = LANGUAGE_CHANGE_ANNOUNCEMENTS[lang] || LANGUAGE_CHANGE_ANNOUNCEMENTS.EN;

  // Always pass the native script so neural Gemini TTS speaks authentic native speech in all 7 languages.
  // If neural TTS is unavailable and browser speechSynthesis lacks a native pack, speakWithBrowserSynthesis
  // automatically substitutes config.phoneticSpoken.
  speakWithProperPronunciation(config.nativeSpoken, lang, {
    voiceModel: options?.voiceModel || DEFAULT_FEMALE_VOICE,
    onStart: options?.onStart,
    onEnd: options?.onEnd,
  });
}

// Clean speech text according to targeted language
export function prepareTextForSpeech(text: string, lang: LanguageCode): string {
  if (lang === 'TA') return formatTextForTamilSpeech(text);
  if (lang === 'UR') return formatTextForUrduSpeech(text);
  if (lang === 'HI') return formatTextForHindiSpeech(text);
  if (lang === 'TE') return formatTextForTeluguSpeech(text);
  if (lang === 'ML') return formatTextForMalayalamSpeech(text);
  if (lang === 'KN') return formatTextForKannadaSpeech(text);

  // General clean for English
  let cleaned = text;
  cleaned = cleaned.replace(/\*\*(.*?)\*\*/g, '$1');
  cleaned = cleaned.replace(/\*(.*?)\*/g, '$1');
  cleaned = cleaned.replace(/`{1,3}(.*?)`{1,3}/g, '$1');
  cleaned = cleaned.replace(/^#+\s+/gm, '');
  cleaned = cleaned.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, ' ');
  cleaned = cleaned.replace(/\bSOC\b/g, 'Soil Organic Carbon');
  cleaned = cleaned.replace(/\bUPI\b/g, 'U P I');
  cleaned = cleaned.replace(/\bTDR\b/g, 'T D R');
  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  return cleaned;
}

// Split into natural sentence chunks to avoid Chrome's >15-second speech truncation bug
export function splitIntoSentences(text: string): string[] {
  // Support Urdu full stop (۔), Hindi/Devanagari danda (।), English/Tamil/Telugu/Malayalam/Kannada punctuation
  const rawChunks = text.split(/(?<=[.?!।۔\n])\s+/);
  const chunks: string[] = [];

  for (const chunk of rawChunks) {
    const trimmed = chunk.trim();
    if (!trimmed) continue;

    if (trimmed.length > 200) {
      const subChunks = trimmed.split(/(?<=[,;،])\s+/);
      for (const sub of subChunks) {
        if (sub.trim()) chunks.push(sub.trim());
      }
    } else {
      chunks.push(trimmed);
    }
  }

  return chunks.length > 0 ? chunks : [text];
}

interface SpeakOptions {
  voiceModel?: FemaleVoiceModel;
  rate?: number;
  pitch?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (err: any) => void;
}

// Global speech tracking state for instant interruption across both Neural TTS Audio & Web Speech API
let activeKeepAliveTimer: any = null;
let currentSessionId = 0;
let isSpeechHalted = false;
let activeAudioElement: HTMLAudioElement | null = null;
let activeTtsAbortController: AbortController | null = null;

// Client-side Blob URL cache for instant repeat voiceover without extra network calls
const ttsAudioBlobCache = new Map<string, string>();
const MAX_CLIENT_TTS_CACHE = 80;

/**
 * INSTANT SPEECH TERMINATION
 * When called, halts any active Gemini Neural TTS audio, aborts pending TTS network fetches,
 * stops browser SpeechSynthesis utterances, and invalidates all queued text chunks immediately.
 */
export function stopSpeech(): void {
  isSpeechHalted = true;
  currentSessionId++; // Invalidate any running session

  if (activeTtsAbortController) {
    try {
      activeTtsAbortController.abort();
    } catch {}
    activeTtsAbortController = null;
  }

  if (activeAudioElement) {
    try {
      activeAudioElement.pause();
      activeAudioElement.currentTime = 0;
      activeAudioElement.onended = null;
      activeAudioElement.onerror = null;
      activeAudioElement.onplay = null;
      activeAudioElement.removeAttribute('src');
    } catch {}
    activeAudioElement = null;
  }

  if (activeKeepAliveTimer) {
    clearInterval(activeKeepAliveTimer);
    activeKeepAliveTimer = null;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch {}
  }
}

/**
 * Check if the user text contains an explicit "stop" command in any of the 7 active languages
 */
export function isStopCommand(text: string): boolean {
  const t = text.trim().toLowerCase();
  const stopKeywords = [
    'stop',
    'halt',
    'pause',
    'quiet',
    'shut up',
    'be quiet',
    'cancel speech',
    'silence',
    'enough',
    // Tamil
    'நிறுத்து',
    'நிறுத்துங்கள்',
    'போதும்',
    'பேசாதே',
    // Hindi
    'रुको',
    'रुकिए',
    'बंद करो',
    'चुप रहो',
    'बस',
    // Urdu
    'روکو',
    'رک جائیں',
    'خاموش',
    'بس کرو',
    // Telugu
    'ఆపు',
    'ఆపండి',
    'చాలు',
    'మాట్లాడకు',
    // Malayalam
    'നിർത്തുക',
    'നിർത്തൂ',
    'മതി',
    'നിർത്താം',
    // Kannada
    'ನಿಲ್ಲಿಸಿ',
    'ನಿಲ್ಲಿಸು',
    'ಸಾಕು',
    'ಬೇಡ',
  ];

  return stopKeywords.some((kw) => t === kw || t.startsWith(kw) || t.endsWith(kw));
}

/**
 * Fallback browser SpeechSynthesis player (only used if server /api/tts is unavailable).
 */
function speakWithBrowserSynthesis(
  rawText: string,
  lang: LanguageCode,
  thisSession: number,
  options?: SpeakOptions
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (options?.onEnd) options.onEnd();
    return;
  }

  setTimeout(() => {
    if (isSpeechHalted || thisSession !== currentSessionId) {
      return;
    }

    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch {}

    const hasNative = hasNativeVoice(lang);
    let chosenText = rawText;
    let chosenTag = LANGUAGE_SPEECH_TAGS[lang] || 'en-IN';

    // If client device does NOT have native voice installed, fallback to phonetic transliteration for announcements
    if (!hasNative && lang !== 'EN') {
      const announcement = LANGUAGE_CHANGE_ANNOUNCEMENTS[lang];
      if (announcement && (rawText === announcement.nativeSpoken || rawText === announcement.spoken)) {
        chosenText = announcement.phoneticSpoken;
        chosenTag = 'en-IN';
      }
    }

    const preparedText = prepareTextForSpeech(chosenText, hasNative ? lang : 'EN');
    const sentences = splitIntoSentences(preparedText);

    if (sentences.length === 0) {
      if (options?.onEnd) options.onEnd();
      return;
    }

    const voiceModel = options?.voiceModel || DEFAULT_FEMALE_VOICE;
    const profile = FEMALE_VOICE_MODELS[voiceModel] || FEMALE_VOICE_MODELS.Nova;
    const voice = getBestVoice(hasNative ? lang : 'EN', voiceModel);

    const pitch = options?.pitch ?? profile.pitch;
    const rate = options?.rate ?? profile.rate;

    let currentIndex = 0;
    let hasStarted = false;
    let isCompleted = false;

    const maxSpeechDuration = Math.max(6000, sentences.length * 4000);
    const safetyTimer = setTimeout(() => {
      if (thisSession === currentSessionId && !isCompleted) {
        isCompleted = true;
        cleanup();
        if (options?.onEnd) options.onEnd();
      }
    }, maxSpeechDuration);

    const cleanup = () => {
      clearTimeout(safetyTimer);
      if (activeKeepAliveTimer) {
        clearInterval(activeKeepAliveTimer);
        activeKeepAliveTimer = null;
      }
    };

    activeKeepAliveTimer = setInterval(() => {
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
        window.speechSynthesis.resume();
      } else {
        cleanup();
      }
    }, 10000);

    const speakNext = () => {
      if (isSpeechHalted || thisSession !== currentSessionId) {
        cleanup();
        return;
      }

      if (currentIndex >= sentences.length) {
        if (!isCompleted) {
          isCompleted = true;
          cleanup();
          if (options?.onEnd) options.onEnd();
        }
        return;
      }

      const sentence = sentences[currentIndex];
      const utterance = new SpeechSynthesisUtterance(sentence);

      utterance.lang = hasNative ? chosenTag : 'en-IN';
      if (voice) {
        utterance.voice = voice;
      }
      utterance.rate = rate;
      utterance.pitch = pitch;

      utterance.onstart = () => {
        if (!hasStarted) {
          hasStarted = true;
          if (options?.onStart) options.onStart();
        }
      };

      utterance.onend = () => {
        if (isSpeechHalted || thisSession !== currentSessionId) {
          cleanup();
          return;
        }
        currentIndex++;
        speakNext();
      };

      utterance.onerror = () => {
        if (isSpeechHalted || thisSession !== currentSessionId) {
          cleanup();
          return;
        }
        currentIndex++;
        if (currentIndex < sentences.length) {
          speakNext();
        } else if (!isCompleted) {
          isCompleted = true;
          cleanup();
          if (options?.onEnd) options.onEnd();
        }
      };

      try {
        window.speechSynthesis.speak(utterance);
      } catch {
        if (!isCompleted) {
          isCompleted = true;
          cleanup();
          if (options?.onEnd) options.onEnd();
        }
      }
    };

    speakNext();
  }, 50);
}

/**
 * Play WAV audio via Neural Gemini TTS (/api/tts), guaranteeing native authentic speech
 * across ALL 7 implemented languages (EN, TA, HI, UR, TE, ML, KN) on every browser/OS.
 */
async function playViaNeuralTts(
  preparedText: string,
  rawText: string,
  lang: LanguageCode,
  thisSession: number,
  options?: SpeakOptions
) {
  const voiceModel = options?.voiceModel || DEFAULT_FEMALE_VOICE;
  const cacheKey = `${lang}:${voiceModel}:${preparedText}`;

  try {
    let blobUrl = ttsAudioBlobCache.get(cacheKey);

    if (!blobUrl) {
      const controller = new AbortController();
      activeTtsAbortController = controller;

      // Notify UI immediately that speech preparation/playback has started
      if (options?.onStart) options.onStart();

      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          text: preparedText,
          language: lang,
          voiceModel,
        }),
      });

      if (activeTtsAbortController === controller) {
        activeTtsAbortController = null;
      }

      if (isSpeechHalted || thisSession !== currentSessionId) {
        return;
      }

      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('audio')) {
        throw new Error(`Neural TTS HTTP ${res.status}`);
      }

      const wavBlob = await res.blob();
      if (!wavBlob || wavBlob.size < 100) {
        throw new Error('Empty audio payload received from TTS');
      }

      if (isSpeechHalted || thisSession !== currentSessionId) {
        return;
      }

      blobUrl = URL.createObjectURL(wavBlob);
      if (ttsAudioBlobCache.size >= MAX_CLIENT_TTS_CACHE) {
        const oldestKey = ttsAudioBlobCache.keys().next().value;
        if (oldestKey) {
          const oldUrl = ttsAudioBlobCache.get(oldestKey);
          if (oldUrl) URL.revokeObjectURL(oldUrl);
          ttsAudioBlobCache.delete(oldestKey);
        }
      }
      ttsAudioBlobCache.set(cacheKey, blobUrl);
    } else {
      if (options?.onStart) options.onStart();
    }

    if (isSpeechHalted || thisSession !== currentSessionId) {
      return;
    }

    const audio = new Audio(blobUrl);
    activeAudioElement = audio;

    audio.onplay = () => {
      if (isSpeechHalted || thisSession !== currentSessionId) {
        audio.pause();
        return;
      }
      if (options?.onStart) options.onStart();
    };

    audio.onended = () => {
      if (activeAudioElement === audio) {
        activeAudioElement = null;
      }
      if (thisSession === currentSessionId && options?.onEnd) {
        options.onEnd();
      }
    };

    audio.onerror = () => {
      if (activeAudioElement === audio) {
        activeAudioElement = null;
      }
      if (!isSpeechHalted && thisSession === currentSessionId) {
        speakWithBrowserSynthesis(rawText, lang, thisSession, options);
      }
    };

    await audio.play();
  } catch (err: any) {
    if (err?.name === 'AbortError' || isSpeechHalted || thisSession !== currentSessionId) {
      return;
    }
    // Seamless browser SpeechSynthesis fallback if neural TTS fails or autoplay blocked
    speakWithBrowserSynthesis(rawText, lang, thisSession, options);
  }
}

/**
 * Primary multilingual speech synthesizer with instant interruption control.
 * Uses server-side Gemini Neural TTS (/api/tts) for fluent native output in all 7 languages
 * (EN, TA, HI, UR, TE, ML, KN) with female voices, plus automatic browser fallback.
 */
export function speakWithProperPronunciation(
  rawText: string,
  lang: LanguageCode,
  options?: SpeakOptions
) {
  if (typeof window === 'undefined') {
    if (options?.onEnd) options.onEnd();
    return;
  }

  // Halt any existing speech immediately
  stopSpeech();

  const cleanedText = prepareTextForSpeech(rawText, lang);
  if (!cleanedText) {
    if (options?.onEnd) options.onEnd();
    return;
  }

  const thisSession = ++currentSessionId;
  isSpeechHalted = false;

  void playViaNeuralTts(cleanedText, rawText, lang, thisSession, options);
}

