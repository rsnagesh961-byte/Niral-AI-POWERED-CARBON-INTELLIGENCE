import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized GoogleGenAI clients
let aiClient: GoogleGenAI | null = null;
let ttsAiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// speechMetadata and speechConfig require v1beta on @google/genai >= 3.0.0
function getTtsAIClient(): GoogleGenAI | null {
  if (!ttsAiClient && process.env.GEMINI_API_KEY) {
    ttsAiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return ttsAiClient;
}

// Health Check API
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// Language detection helper for all 7 active languages (EN, TA, HI, UR, TE, ML, KN)
function detectTargetLanguage(prompt: string, requestedLang: string = 'EN'): string {
  if (/[\u0600-\u06FF]/.test(prompt)) return 'UR'; // Urdu Arabic script
  if (/[\u0B80-\u0BFF]/.test(prompt)) return 'TA'; // Tamil script
  if (/[\u0900-\u097F]/.test(prompt)) return 'HI'; // Hindi Devanagari script
  if (/[\u0C00-\u0C7F]/.test(prompt)) return 'TE'; // Telugu script
  if (/[\u0D00-\u0D7F]/.test(prompt)) return 'ML'; // Malayalam script
  if (/[\u0C80-\u0CFF]/.test(prompt)) return 'KN'; // Kannada script
  return requestedLang.toUpperCase();
}

// Comprehensive Fallback Knowledge Base for Agritech & General Q&A
// Supports English, Tamil, Hindi, Urdu, Telugu, Malayalam, and Kannada dynamically (<= 25 words)
function getSmartFallbackResponse(prompt: string, language: string = 'EN'): string {
  const p = prompt.toLowerCase();
  const effectiveLang = detectTargetLanguage(prompt, language);

  // 1. TAMIL (தமிழ்)
  if (effectiveLang === 'TA') {
    if (p.includes('விலை') || p.includes('கிரெடிட்') || p.includes('credit') || p.includes('rate') || p.includes('பணம்')) {
      return 'தற்போதைய ஒரு டன் கார்பன் கிரெடிட் மதிப்பு ₹2,500 ஆகும். இது NPCI UPI மூலம் உடனடியாக உங்கள் வங்கிக் கணக்கில் வரவு வைக்கப்படும்.';
    }
    if (p.includes('ஈரப்பதம்') || p.includes('நீர்') || p.includes('moisture') || p.includes('பாசனம்')) {
      return 'மண்ணில் 25 முதல் 30 சதவீத ஈரப்பதம் நுண்ணுயிரிகளுக்கும் கரிம கார்பன் சேமிப்பிற்கும் மிகச் சிறந்தது.';
    }
    if (p.includes('அதிகரி') || p.includes('உரம்') || p.includes('வளர்ச்சி') || p.includes('வளம்') || p.includes('உயர்த்த')) {
      return 'மண் கரிம கார்பனை உயர்த்த மண்புழு உரம் மற்றும் பயோசார் சேர்க்கவும். பயிர் கழிவுகளை எரிக்காமல் மண்ணில் மக்கச் செய்யவும்.';
    }
    if (p.includes('அளவிடு') || p.includes('வாக்லி') || p.includes('ஆய்வு') || p.includes('டெஸ்ட்')) {
      return 'மண் கரிம கார்பனை வாக்லி-பிளாக் வேதியியல் முறை மற்றும் எங்களின் எட்ஜ் சென்சார்கள் மூலம் உடனடியாக துல்லியமாக அளவிடலாம்.';
    }
    if (p.includes('நெல்') || p.includes('மீத்தேன்') || p.includes('பயிர்')) {
      return 'நெல் சாகுபடியில் மாற்று நனைத்தல்-உலர்த்துதல் முறையை கையாளுங்கள்; இது மீத்தேனை 40 சதவீதம் குறைத்து கூடுதல் கார்பன் வருவாய் தரும்.';
    }
    return 'கார்பன்சென்ஸ் உங்கள் நிலத்தடி மண் வளம், ஈரப்பதம் மற்றும் கார்பன் அளவை நொடிக்குள் துல்லியமாக கணக்கிட்டு கூடுதல் வருவாய் ஈட்ட உதவுகிறது.';
  }

  // 2. URDU (اردو)
  if (effectiveLang === 'UR') {
    if (p.includes('قیمت') || p.includes('کریڈٹ') || p.includes('رقم') || p.includes('پیسے') || p.includes('upi')) {
      return 'فی ٹن کاربن کریڈٹ کی تصدیق شدہ قیمت ₹2,500 ہے، جو فوری NPCI UPI کے ذریعے آپ کے اکاؤنٹ میں منتقل ہوتی ہے۔';
    }
    if (p.includes('نمی') || p.includes('پانی') || p.includes('moisture')) {
      return 'مٹی میں 25 سے 30 فیصد نمی کاربن جذب کرنے اور مائیکروبیل سرگرمی کے لیے بہترین ہے۔';
    }
    if (p.includes('اضافہ') || p.includes('کھاد') || p.includes('بہتر') || p.includes('بڑھائیں')) {
      return 'مٹی میں نامیاتی کاربن بڑھانے کے لیے بائیوچار اور قدرتی کھاد ڈالیں اور باقیات کو جلانے سے گریز کریں۔';
    }
    if (p.includes('چاول') || p.includes('دھان') || p.includes('میتھین')) {
      return 'دھان میں متبادل گیلا اور خشک کرنے کا طریقہ اپنائیں، جس سے میتھین 40 فیصد کم اور کریڈٹ زیادہ ملتے ہیں۔';
    }
    return 'کاربن سینس زمین کے نیچے مٹی کی نمی اور نامیاتی کاربن کی درست پیمائش کر کے کسانوں کی آمدنی بڑھاتا ہے۔';
  }

  // 3. HINDI (हिंदी)
  if (effectiveLang === 'HI') {
    if (p.includes('मूल्य') || p.includes('दाम') || p.includes('क्रेडिट') || p.includes('पैसे') || p.includes('रुपये')) {
      return 'वर्तमान में 1 टन कार्बन क्रेडिट का मूल्य ₹2,500 है, जो NPCI UPI द्वारा सीधे आपके बैंक खाते में भेजा जाता है।';
    }
    if (p.includes('नमी') || p.includes('पानी') || p.includes('सिंचाई')) {
      return 'मृदा में 25% से 30% नमी सूक्ष्मजीवों की सक्रियता और कार्बन संचय के लिए सबसे उपयुक्त है।';
    }
    if (p.includes('बढ़ाएं') || p.includes('खाद') || p.includes('उपजाऊ') || p.includes('सुधार')) {
      return 'मृदा जैविक कार्बन बढ़ाने के लिए वर्मीकम्पोस्ट और बायोचार का उपयोग करें तथा फसल अवशेषों को खेत में मिलाएं।';
    }
    if (p.includes('धान') || p.includes('चावल') || p.includes('मीथेन')) {
      return 'धान में एडब्ल्यूडी सिंचाई पद्धति अपनाएं; इससे मीथेन में 40% कमी आती है और अधिक कार्बन क्रेडिट मिलता है।';
    }
    return 'कार्बनसेंस आपके खेत की उप-मृदा में कार्बन और नमी की सटीक निगरानी कर किसानों की आय बढ़ाने में मदद करता है।';
  }

  // 4. TELUGU (తెలుగు)
  if (effectiveLang === 'TE') {
    if (p.includes('ధర') || p.includes('క్రెడిట్') || p.includes('డబ్బులు') || p.includes('upi')) {
      return 'ప్రస్తుత 1 టన్ను కార్బన్ క్రెడిట్ విలువ ₹2,500. ఇది నేరుగా NPCI UPI ద్వారా మీ బ్యాంక్ ఖాతాలో జమ చేయబడుతుంది.';
    }
    if (p.includes('తేమ') || p.includes('నీరు') || p.includes('సాగు')) {
      return 'నేలలో 25% నుండి 30% తేమ సూక్ష్మజీవుల పనితీరుకు మరియు కార్బన్ స్థిరీకరణకు చాలా అనుకూలం.';
    }
    if (p.includes('పెంచడం') || p.includes('ఎరువు') || p.includes('సేంద్రీయ') || p.includes('పెంచా')) {
      return 'నేలలో సేంద్రీయ కార్బన్‌ను పెంచడానికి వర్మీకంపోస్ట్ మరియు బయోచార్ వేయండి, వ్యర్థాలను కాల్చవద్దు.';
    }
    return 'కార్బన్‌సెన్స్ మీ నేల అంతర్భాగ తేమ మరియు కార్బన్ శాతాన్ని నిరంతరం పర్యవేక్షించి అదనపు ఆదాయాన్ని అందిస్తుంది.';
  }

  // 5. MALAYALAM (മലയാളം)
  if (effectiveLang === 'ML') {
    if (p.includes('വില') || p.includes('ക്രെഡിറ്റ്') || p.includes('പണം') || p.includes('upi')) {
      return 'ഒരു ടൺ കാർബൺ ക്രെഡിറ്റിന്റെ നിലവിലെ മൂല്യം ₹2,500 ആണ്, ഇത് NPCI UPI വഴി നേരിട്ട് ബാങ്ക് അക്കൗണ്ടിൽ എത്തും.';
    }
    if (p.includes('ഈർപ്പം') || p.includes('വെള്ളം')) {
      return 'മണ്ണിൽ 25 മുതൽ 30 ശതമാനം വരെ ഈർപ്പം സൂക്ഷ്മജീവികളുടെ പ്രവർത്തനത്തിനും കാർബൺ സംഭരണത്തിനും ഉത്തമമാണ്.';
    }
    if (p.includes('വർദ്ധി') || p.includes('വളം') || p.includes('കാർബൺ')) {
      return 'മണ്ണിലെ കാർബൺ വർദ്ധിപ്പിക്കാൻ ബയോചാറും മണ്ണിര കമ്പോസ്റ്റും ഉപയോഗിക്കുക, വിള അവശിഷ്ടങ്ങൾ കത്തിക്കരുത്.';
    }
    return 'കാർബൺസെൻസ് നിങ്ങളുടെ മണ്ണിലെ കാർബണും ഈർപ്പവും കൃത്യമായി അളന്ന് കർഷകർക്ക് കൂടുതൽ വരുമാനം നേടാൻ സഹായിക്കുന്നു.';
  }

  // 6. KANNADA (ಕನ್ನಡ)
  if (effectiveLang === 'KN') {
    if (p.includes('ಬೆಲೆ') || p.includes('ಕ್ರೆಡಿಟ್') || p.includes('ಹಣ') || p.includes('upi')) {
      return 'ಒಂದು ಟನ್ ಕಾರ್ಬನ್ ಕ್ರೆಡಿಟ್ ಮೌಲ್ಯ ₹2,500 ಆಗಿದೆ, ಇದನ್ನು NPCI UPI ಮೂಲಕ ನೇರವಾಗಿ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮಾ ಮಾಡಲಾಗುತ್ತದೆ.';
    }
    if (p.includes('ತೇವಾಂಶ') || p.includes('ನೀರು')) {
      return 'ಮಣ್ಣಿನಲ್ಲಿ 25% ರಿಂದ 30% ತೇವಾಂಶವು ಸೂಕ್ಷ್ಮಜೀವಿಗಳ ಚಟುವಟಿಕೆ ಮತ್ತು ಇಂಗಾಲ ಸಂಗ್ರಹಣೆಗೆ ಅತ್ಯುತ್ತಮವಾಗಿದೆ.';
    }
    if (p.includes('ಹೆಚ್ಚಿಸ') || p.includes('ಗೊಬ್ಬರ') || p.includes('ಇಂಗಾಲ')) {
      return 'ಮಣ್ಣಿನ ಸಾವಯವ ಇಂಗಾಲವನ್ನು ಹೆಚ್ಚಿಸಲು ಬಯೋಚಾರ್ ಮತ್ತು ಎರೆಹುಳು ಗೊಬ್ಬರ ಬಳಸಿ, ಬೆಳೆ ತ್ಯಾಜ್ಯವನ್ನು ಸುಡಬೇಡಿ.';
    }
    return 'ಕಾರ್ಬನ್‌ಸೆನ್ಸ್ ನಿಮ್ಮ ಮಣ್ಣಿನ ಆಳದ ಇಂಗಾಲ ಮತ್ತು ತೇವಾಂಶವನ್ನು ನಿಖರವಾಗಿ ಅಳೆದು ರೈತರ ಆದಾಯ ಹೆಚ್ಚಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.';
  }

  // 7. ENGLISH (Default)
  if (p.includes('price') || p.includes('credit') || p.includes('rate') || p.includes('upi') || p.includes('inr')) {
    return 'The current verified soil carbon credit rate is ₹2,500 per tonne, settled directly to your bank account via instant UPI transfer.';
  }
  if (p.includes('moisture') || p.includes('water') || p.includes('tdr')) {
    return 'Optimal volumetric water content for soil organic carbon sequestration is 25% to 30% for peak microbial activity.';
  }
  if (p.includes('increase') || p.includes('boost') || p.includes('biochar') || p.includes('compost')) {
    return 'Apply biochar compost, avoid heavy tilling, and incorporate crop residues to rapidly increase soil organic carbon.';
  }
  return 'CarbonSense accurately tracks subterranean soil redox and moisture to optimize soil organic carbon and farmer carbon credit payouts.';
}

// Strict multi-language low-latency system prompt
const SYSTEM_PROMPT_FAST = `You are CarbonSense AI, a friendly, intelligent agronomy and soil carbon voice assistant with a natural female tone.
CRITICAL LANGUAGE BEHAVIOURAL RULE:
You MUST respond dynamically in the EXACT language requested or detected.
The 7 supported languages are: English ('EN'), Tamil ('TA'), Hindi ('HI'), Urdu ('UR'), Telugu ('TE'), Malayalam ('ML'), and Kannada ('KN').
- If language is Tamil ('TA') or Tamil text is present, respond ONLY in fluent Tamil script (தமிழ்).
- If language is Urdu ('UR') or Urdu text is present, respond ONLY in fluent Urdu script (اردو).
- If language is Hindi ('HI') or Hindi text is present, respond ONLY in fluent Hindi script (हिंदी).
- If language is Telugu ('TE') or Telugu text is present, respond ONLY in fluent Telugu script (తెలుగు).
- If language is Malayalam ('ML') or Malayalam text is present, respond ONLY in fluent Malayalam script (മലയാളം).
- If language is Kannada ('KN') or Kannada text is present, respond ONLY in fluent Kannada script (ಕನ್ನಡ).
- If language is English ('EN'), respond in clear English.
STRICT RULE: Do NOT default to English when a non-English language is detected or selected.
Keep answers concise and direct: 1 to 2 short sentences (maximum 25 words), optimized for clear natural speech synthesis. Do not use markdown symbols, stars, or bullet points.`;

function buildContentPayload(prompt: string, language: string, history: any[] = []) {
  const effectiveLang = detectTargetLanguage(prompt, language);
  const contents: any[] = [];

  if (Array.isArray(history) && history.length > 0) {
    const recentHistory = history.slice(-2);
    for (const item of recentHistory) {
      if (item.text && (item.role === 'user' || item.role === 'model')) {
        contents.push({
          role: item.role,
          parts: [{ text: item.text }],
        });
      }
    }
  }

  let langInstruction = `[Language: English]`;
  if (effectiveLang === 'TA') langInstruction = `[Language: Tamil (தமிழ்) - Respond ONLY in Tamil script]`;
  else if (effectiveLang === 'UR') langInstruction = `[Language: Urdu (اردو) - Respond ONLY in Urdu script]`;
  else if (effectiveLang === 'HI') langInstruction = `[Language: Hindi (हिंदी) - Respond ONLY in Hindi Devanagari script]`;
  else if (effectiveLang === 'TE') langInstruction = `[Language: Telugu (తెలుగు) - Respond ONLY in Telugu script]`;
  else if (effectiveLang === 'ML') langInstruction = `[Language: Malayalam (മലയാളം) - Respond ONLY in Malayalam script]`;
  else if (effectiveLang === 'KN') langInstruction = `[Language: Kannada (ಕನ್ನಡ) - Respond ONLY in Kannada script]`;

  contents.push({
    role: 'user',
    parts: [
      {
        text: `${langInstruction} Question: ${prompt}\nDirect answer (max 25 words, 1-2 sentences in ${effectiveLang}):`,
      },
    ],
  });

  return contents;
}

// Low-latency streaming endpoint using Server-Sent Events (SSE)
app.post('/api/ai-assistant/stream', async (req: Request, res: Response) => {
  const { prompt, language = 'EN', history = [] } = req.body;

  if (!prompt || typeof prompt !== 'string') {
    res.status(400).json({ error: 'Prompt is required' });
    return;
  }

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders?.();

  const ai = getAIClient();
  if (!ai) {
    const fallback = getSmartFallbackResponse(prompt, language);
    res.write(`data: ${JSON.stringify({ text: fallback, done: true, source: 'fallback' })}\n\n`);
    res.write('data: [DONE]\n\n');
    res.end();
    return;
  }

  const contents = buildContentPayload(prompt, language, history);

  try {
    const candidateModels: Array<{ model: string; config: any }> = [
      {
        model: 'gemini-4-hydrogen',
        config: {
          systemInstruction: SYSTEM_PROMPT_FAST,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      },
      {
        model: 'gemini-3.1-flash-lite',
        config: {
          systemInstruction: SYSTEM_PROMPT_FAST,
        },
      },
    ];
    let streamStarted = false;

    for (const candidate of candidateModels) {
      try {
        const stream = await ai.models.generateContentStream({
          model: candidate.model,
          contents,
          config: candidate.config,
        });

        streamStarted = true;
        for await (const chunk of stream) {
          if (chunk.text) {
            res.write(`data: ${JSON.stringify({ text: chunk.text, source: candidate.model })}\n\n`);
          }
        }
        res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
        res.write('data: [DONE]\n\n');
        res.end();
        return;
      } catch (err: any) {
        if (!streamStarted) {
          console.warn(`Streaming attempt with ${candidate.model} failed, retrying next:`, err?.message || err);
          continue;
        } else {
          throw err;
        }
      }
    }

    // Fallback if all streams failed before sending
    const fallback = getSmartFallbackResponse(prompt, language);
    res.write(`data: ${JSON.stringify({ text: fallback, done: true, source: 'fallback' })}\n\n`);
    res.write('data: [DONE]\n\n');
    res.end();
  } catch (error: any) {
    console.error('Streaming error:', error?.message || error);
    const fallback = getSmartFallbackResponse(prompt, language);
    res.write(`data: ${JSON.stringify({ text: fallback, done: true, error: true })}\n\n`);
    res.write('data: [DONE]\n\n');
    res.end();
  }
});

// Ultra-fast Direct JSON endpoint with low-latency parameters
app.post('/api/ai-assistant', async (req: Request, res: Response) => {
  const { prompt, language = 'EN', history = [] } = req.body;

  if (!prompt || typeof prompt !== 'string') {
    res.status(400).json({ error: 'Prompt is required' });
    return;
  }

  const ai = getAIClient();

  if (!ai) {
    const fallbackText = getSmartFallbackResponse(prompt, language);
    res.json({ reply: fallbackText, source: 'fallback' });
    return;
  }

  const contents = buildContentPayload(prompt, language, history);

  try {
    let responseText = '';
    const candidateModels: Array<{ model: string; config: any }> = [
      {
        model: 'gemini-4-hydrogen',
        config: {
          systemInstruction: SYSTEM_PROMPT_FAST,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      },
      {
        model: 'gemini-3.1-flash-lite',
        config: {
          systemInstruction: SYSTEM_PROMPT_FAST,
        },
      },
    ];

    for (const candidate of candidateModels) {
      try {
        const response = await ai.models.generateContent({
          model: candidate.model,
          contents,
          config: candidate.config,
        });
        if (response.text) {
          responseText = response.text.trim();
          res.json({ reply: responseText, source: candidate.model });
          return;
        }
      } catch (err: any) {
        console.warn(`Model ${candidate.model} attempt failed:`, err?.message || err);
      }
    }

    const reply = responseText || getSmartFallbackResponse(prompt, language);
    res.json({ reply, source: 'smart-kb' });
  } catch (error: any) {
    console.error('Gemini API generation error:', error?.message || error);
    const fallbackText = getSmartFallbackResponse(prompt, language);
    res.json({ reply: fallbackText, source: 'fallback', error: error?.message });
  }
});

// In-memory LRU cache for generated Gemini TTS WAV audio (instant replay)
const ttsAudioCache = new Map<string, Buffer>();
const MAX_TTS_CACHE_ENTRIES = 120;

const TTS_LANGUAGE_STYLES: Record<string, string> = {
  EN: 'Warm, clear, natural Indian English female speaker',
  TA: 'Warm, clear, fluent Tamil female speaker with natural Tamil pronunciation',
  HI: 'Warm, clear, fluent Hindi female speaker with natural Devanagari pronunciation',
  UR: 'Warm, clear, fluent Urdu female speaker with natural Urdu pronunciation',
  TE: 'Warm, clear, fluent Telugu female speaker with natural Telugu pronunciation',
  ML: 'Warm, clear, fluent Malayalam female speaker with natural Malayalam pronunciation',
  KN: 'Warm, clear, fluent Kannada female speaker with natural Kannada pronunciation',
};

const TTS_VOICE_MAP: Record<string, string> = {
  Nova: 'Kore',
  Vega: 'Zephyr',
  Ursa: 'Kore',
  Eclipse: 'Zephyr',
  Capella: 'Kore',
  Lyra: 'Zephyr',
};

// Server-side Text-to-Speech endpoint powered by gemini-3.8-flash-lite-tts for ALL 7 languages
app.post('/api/tts', async (req: Request, res: Response) => {
  const { text, language = 'EN', voiceModel = 'Nova' } = req.body;

  if (!text || typeof text !== 'string' || !text.trim()) {
    res.status(400).json({ error: 'Text is required for speech generation' });
    return;
  }

  const langCode = String(language).toUpperCase();
  const voiceName = TTS_VOICE_MAP[String(voiceModel)] || 'Kore';
  const trimmedText = text.trim().slice(0, 1500);
  const cacheKey = `${langCode}:${voiceName}:${trimmedText}`;

  const cachedWav = ttsAudioCache.get(cacheKey);
  if (cachedWav) {
    res.setHeader('Content-Type', 'audio/wav');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(cachedWav);
    return;
  }

  const ttsAi = getTtsAIClient();
  if (!ttsAi) {
    res.status(503).json({ error: 'TTS service unavailable: GEMINI_API_KEY not configured' });
    return;
  }

  const styleDesc = TTS_LANGUAGE_STYLES[langCode] || TTS_LANGUAGE_STYLES.EN;

  try {
    const response = await ttsAi.models.generateContent({
      model: 'gemini-3.8-flash-lite-tts',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: trimmedText,
              speechMetadata: {
                style: styleDesc,
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      res.status(502).json({ error: 'No audio data returned from TTS model' });
      return;
    }

    const wavBuffer = Buffer.from(base64Audio, 'base64');

    // Maintain bounded LRU cache
    if (ttsAudioCache.size >= MAX_TTS_CACHE_ENTRIES) {
      const oldestKey = ttsAudioCache.keys().next().value;
      if (oldestKey) ttsAudioCache.delete(oldestKey);
    }
    ttsAudioCache.set(cacheKey, wavBuffer);

    res.setHeader('Content-Type', 'audio/wav');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(wavBuffer);
  } catch (error: any) {
    console.error('Gemini TTS generation error:', error?.message || error);
    res.status(500).json({ error: error?.message || 'Failed to generate TTS audio' });
  }
});

// Long-lived browser caching for media assets so lab photos and 3D video load instantly
app.use(['/images', '/videos'], (_req: Request, res: Response, next) => {
  res.setHeader('Cache-Control', 'public, max-age=604800, immutable');
  next();
});

// Vite Middleware for development vs Static serving for production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath, { maxAge: '7d' }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
