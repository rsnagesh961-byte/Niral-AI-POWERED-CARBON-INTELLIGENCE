import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  X,
  Sparkles,
  Send,
  Globe,
  Sliders,
  PlayCircle,
  Square,
  CheckCircle2,
  User,
  Radio,
} from 'lucide-react';
import { LanguageCode, TRANSLATIONS } from '../i18n/translations';
import {
  speakWithProperPronunciation,
  stopSpeech,
  getBestVoice,
  initVoices,
  LANGUAGE_SPEECH_TAGS,
  FemaleVoiceModel,
  FEMALE_VOICE_MODELS,
  DEFAULT_FEMALE_VOICE,
  isStopCommand,
  playLanguageChangeAnnouncement,
  LANGUAGE_CHANGE_ANNOUNCEMENTS,
} from '../utils/speechUtils';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: LanguageCode;
  setLanguage?: (lang: LanguageCode) => void;
}

interface Message {
  sender: 'user' | 'assistant';
  text: string;
  time: string;
  latency?: string;
  isStreaming?: boolean;
  language?: LanguageCode;
  wasStopped?: boolean;
}

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({
  isOpen,
  onClose,
  language: appLanguage,
  setLanguage,
}) => {
  // Active conversation language can be changed dynamically by the user or by typing in that language
  const [conversationLang, setConversationLang] = useState<LanguageCode>(appLanguage || 'EN');

  // Female voice model selection: Vega, Nova, Ursa, Eclipse, Capella, Lyra
  const [selectedVoiceModel, setSelectedVoiceModel] = useState<FemaleVoiceModel>(DEFAULT_FEMALE_VOICE);

  const t = TRANSLATIONS[conversationLang] || TRANSLATIONS.EN;
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeVoiceName, setActiveVoiceName] = useState<string>('');
  const [showVoiceSettings, setShowVoiceSettings] = useState<boolean>(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const activeAbortControllerRef = useRef<AbortController | null>(null);

  // Sync conversation language when app global language changes
  useEffect(() => {
    setConversationLang(appLanguage);
  }, [appLanguage]);

  // Initial welcome greeting for each of the 7 active languages
  const getGreeting = (lang: LanguageCode) => {
    switch (lang) {
      case 'TA':
        return 'வணக்கம்! நான் கார்பன்சென்ஸ் தமிழ் AI பெண் குரல் உதவியாளர். மண் வளம், கார்பன் கிரெடிட் அல்லது விவசாயம் குறித்த எந்த கேள்வியையும் கேளுங்கள்!';
      case 'UR':
        return 'السلام علیکم! میں کاربن سینس AI خاتون وائس اسسٹنٹ ہوں۔ مٹی کی زرخیزی، کاربن کریڈٹ یا زراعت کے متعلق کوئی بھی سوال پوچھیں!';
      case 'HI':
        return 'नमस्ते! मैं कार्बनसेंस AI फीमेल वॉयس असिस्टेंट हूं। मिट्टी के स्वास्थ्य, कार्बन क्रेडिट या कृषि पर कोई भी प्रश्न पूछें!';
      case 'TE':
        return 'నమస్తే! నేను కార్బన్‌సెన్స్ AI మహిళా వాయిస్ అసిస్టెంట్‌ని. నేల ఆరోగ్యం, కార్బన్ క్రెడిట్ లేదా వ్యవసాయం గురించి ఏదైనా ప్రశ్న అడగండి!';
      case 'ML':
        return 'നമസ്കാരം! ഞാൻ കാർബൺസെൻസ് AI മലയാളം വനിതാ വോയ്‌സ് അസിസ്റ്റന്റാണ്. മണ്ണിന്റെ ആരോഗ്യം, കാർബൺ ക്രെഡിറ്റ് അല്ലെങ്കിൽ കൃഷിയെക്കുറിച്ച് എന്തും ചോദിക്കൂ!';
      case 'KN':
        return 'ನಮಸ್ಕಾರ! ನಾನು ಕಾರ್ಬನ್‌ಸೆನ್ಸ್ AI ಕನ್ನಡ ಮಹಿಳಾ ಧ್ವನಿ ಸಹಾಯಕಿ. ಮಣ್ಣಿನ ಆರೋಗ್ಯ, ಕಾರ್ಬನ್ ಕ್ರೆಡಿಟ್ ಅಥವಾ ಕೃಷಿಯ ಬಗ್ಗೆ ಯಾವುದೇ ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಿ!';
      default:
        return `Hello! I am CarbonSense AI, your voice assistant powered by female voice model ${selectedVoiceModel}. Ask me anything about soil organic carbon, credit pricing, or agronomy!`;
    }
  };

  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'assistant',
      text: getGreeting(conversationLang),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language: conversationLang,
    },
  ]);

  // Keep initial greeting synced when conversation language switches before chat starts
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].sender === 'assistant' && !prev[0].wasStopped) {
        return [
          {
            ...prev[0],
            text: getGreeting(conversationLang),
            language: conversationLang,
          },
        ];
      }
      return prev;
    });
  }, [conversationLang, selectedVoiceModel]);

  // Voice detection and hardware voice name binding
  useEffect(() => {
    initVoices(() => {
      const bestVoice = getBestVoice(conversationLang, selectedVoiceModel);
      if (bestVoice) {
        setActiveVoiceName(bestVoice.name);
      } else {
        setActiveVoiceName(`Female ${selectedVoiceModel} (${LANGUAGE_SPEECH_TAGS[conversationLang] || 'en-IN'})`);
      }
    });

    const initialVoice = getBestVoice(conversationLang, selectedVoiceModel);
    if (initialVoice) {
      setActiveVoiceName(initialVoice.name);
    } else {
      setActiveVoiceName(`Female ${selectedVoiceModel} (${LANGUAGE_SPEECH_TAGS[conversationLang] || 'en-IN'})`);
    }
  }, [conversationLang, selectedVoiceModel]);

  // Auto-scroll on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Stop speech if modal closes or user navigates away
  useEffect(() => {
    if (!isOpen) {
      handleHaltSpeech();
      setIsListening(false);
    }
  }, [isOpen]);

  // INSTANT SPEECH INTERRUPTION & TERMINATION
  const handleHaltSpeech = () => {
    // 1. Abort network streaming fetch immediately
    if (activeAbortControllerRef.current) {
      activeAbortControllerRef.current.abort();
      activeAbortControllerRef.current = null;
    }

    // 2. Halt SpeechSynthesis engine and invalidate queued chunks
    stopSpeech();

    // 3. Reset state immediately
    setIsSpeaking(false);
    setIsLoading(false);
  };

  // Speak aloud using the assigned female voice model with proper language dialect
  const handleSpeak = (text: string, targetLang: LanguageCode = conversationLang) => {
    handleHaltSpeech();

    speakWithProperPronunciation(text, targetLang, {
      voiceModel: selectedVoiceModel,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  // Test current female voice pronunciation in any of the 7 languages
  const handleTestPronunciation = () => {
    let testPhrase = '';
    switch (conversationLang) {
      case 'TA':
        testPhrase = `வணக்கம்! நான் உங்கள் பெண் குரல் உதவியாளர் ${selectedVoiceModel}. எனது தமிழ் உச்சரிப்பு மிகத் தெளிவாகவும் சரியாகவும் ஒலிக்கிறது.`;
        break;
      case 'UR':
        testPhrase = `السلام علیکم! میں آپ کی وائس اسسٹنٹ ${selectedVoiceModel} ہوں۔ میری اردو آواز بالکل واضح اور درست ہے۔`;
        break;
      case 'HI':
        testPhrase = `नमस्ते! मैं आपकी महिला वॉयस असिस्टेंट ${selectedVoiceModel} हूं। मेरी हिंदी आवाज स्पष्ट और स्वाभाविक है।`;
        break;
      case 'TE':
        testPhrase = `నమస్తే! నేను మీ మహిళా వాయిస్ అసిస్టెంట్ ${selectedVoiceModel}. నా తెలుగు ఉచ్చారణ స్పష్టంగా ఉంది.`;
        break;
      case 'ML':
        testPhrase = `നമസ്കാരം! ഞാൻ നിങ്ങളുടെ വനിതാ വോയ്‌സ് അസിസ്റ്റന്റ് ${selectedVoiceModel} ആണ്. എന്റെ മലയാളം ഉച്ചാരണം വ്യക്തവും സ്വാഭാവികവുമാണ്.`;
        break;
      case 'KN':
        testPhrase = `ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಮಹಿಳಾ ಧ್ವನಿ ಸಹಾಯಕಿ ${selectedVoiceModel}. ನನ್ನ ಕನ್ನಡ ಉಚ್ಚಾರಣೆ ಸ್ಪಷ್ಟ ಮತ್ತು ನೈಸರ್ಗಿಕವಾಗಿದೆ.`;
        break;
      default:
        testPhrase = `Hello! I am CarbonSense assistant with female voice profile ${selectedVoiceModel}. Voice synthesis is operating with high clarity.`;
        break;
    }
    handleSpeak(testPhrase, conversationLang);
  };

  // Detect script from text across all 7 supported scripts
  const detectLanguageFromText = (text: string): LanguageCode => {
    if (/[\u0600-\u06FF]/.test(text)) return 'UR'; // Urdu
    if (/[\u0B80-\u0BFF]/.test(text)) return 'TA'; // Tamil
    if (/[\u0900-\u097F]/.test(text)) return 'HI'; // Hindi
    if (/[\u0C00-\u0C7F]/.test(text)) return 'TE'; // Telugu
    if (/[\u0D00-\u0D7F]/.test(text)) return 'ML'; // Malayalam
    if (/[\u0C80-\u0CFF]/.test(text)) return 'KN'; // Kannada
    return conversationLang; // Default to currently selected language
  };

  // Speech Recognition with targeted language dialect
  const handleToggleListening = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }

    // If assistant was speaking, interrupt immediately!
    handleHaltSpeech();

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser. Please type your query in the box below.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = LANGUAGE_SPEECH_TAGS[conversationLang] || 'en-IN';
      recognition.interimResults = false;

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        setIsListening(false);
        handleSendQuery(transcript);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognition.start();
    } catch (e) {
      console.error(e);
      setIsListening(false);
    }
  };

  // Send query to Gemini with dynamic multi-language response and interrupt checking
  const handleSendQuery = async (queryText?: string) => {
    const promptToAsk = (queryText || inputText).trim();
    if (!promptToAsk) return;

    // Check if the user command is an explicit STOP command in any language
    if (isStopCommand(promptToAsk)) {
      handleHaltSpeech();
      setInputText('');

      const stopNotice =
        conversationLang === 'TA'
          ? '⏹ உரை வாசிப்பு உடனடியாக நிறுத்தப்பட்டது.'
          : conversationLang === 'UR'
          ? '⏹ تقریر فوری طور پر روک دی گئی ہے۔'
          : conversationLang === 'HI'
          ? '⏹ बोलना तुरंत रोक दिया गया।'
          : conversationLang === 'TE'
          ? '⏹ ప్రసంగం వెంటనే ఆపబడింది.'
          : conversationLang === 'ML'
          ? '⏹ ശബ്ദ വിവരണം ഉടൻ നിർത്തി.'
          : conversationLang === 'KN'
          ? '⏹ ಧ್ವನಿ ವಿವರಣೆ ತಕ್ಷಣ ನಿಲ್ಲಿಸಲಾಗಿದೆ.'
          : '⏹ Speech output halted immediately.';

      setMessages((prev) => [
        ...prev,
        {
          sender: 'user',
          text: promptToAsk,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
        {
          sender: 'assistant',
          text: stopNotice,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          wasStopped: true,
        },
      ]);
      return;
    }

    // Interrupt any existing audio immediately before processing new query
    handleHaltSpeech();

    // Dynamically detect if user spoke/typed in an active language
    const detectedLang = detectLanguageFromText(promptToAsk);
    if (detectedLang !== conversationLang) {
      setConversationLang(detectedLang);
    }

    const userMsg: Message = {
      sender: 'user',
      text: promptToAsk,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language: detectedLang,
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputText('');
    setIsLoading(true);

    const startTime = performance.now();
    const abortController = new AbortController();
    activeAbortControllerRef.current = abortController;

    const historyPayload = newMessages.slice(-4).map((m) => ({
      role: m.sender === 'user' ? 'user' : 'model',
      text: m.text,
    }));

    let assistantText = '';
    const tempAssistantMsg: Message = {
      sender: 'assistant',
      text: '',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isStreaming: true,
      language: detectedLang,
    };

    try {
      // 1. Attempt ultra-low latency SSE streaming first
      const streamRes = await fetch('/api/ai-assistant/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: abortController.signal,
        body: JSON.stringify({
          prompt: promptToAsk,
          language: detectedLang,
          history: historyPayload,
        }),
      });

      if (streamRes.ok && streamRes.body) {
        setMessages((prev) => [...prev, tempAssistantMsg]);
        setIsLoading(false);

        const reader = streamRes.body.getReader();
        const decoder = new TextDecoder('utf-8');
        let buffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            const trimmed = line.trim();
            if (trimmed.startsWith('data: ')) {
              const dataStr = trimmed.slice(6);
              if (dataStr === '[DONE]') break;
              try {
                const parsed = JSON.parse(dataStr);
                if (parsed.text) {
                  assistantText += parsed.text;
                  const currentText = assistantText;
                  setMessages((prev) => {
                    const updated = [...prev];
                    const last = updated[updated.length - 1];
                    if (last && last.sender === 'assistant' && last.isStreaming) {
                      last.text = currentText;
                    }
                    return updated;
                  });
                }
              } catch {
                // Ignore parse errors on partial stream chunks
              }
            }
          }
        }

        const elapsedSec = ((performance.now() - startTime) / 1000).toFixed(1) + 's';

        setMessages((prev) => {
          const updated = [...prev];
          const last = updated[updated.length - 1];
          if (last && last.sender === 'assistant') {
            last.text = assistantText;
            last.isStreaming = false;
            last.latency = elapsedSec;
          }
          return updated;
        });

        // Speak aloud with targeted female voice in the exact detected language
        handleSpeak(assistantText, detectedLang);
        return;
      }

      // 2. Direct JSON fallback endpoint
      const res = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: abortController.signal,
        body: JSON.stringify({
          prompt: promptToAsk,
          language: detectedLang,
          history: historyPayload,
        }),
      });

      let replyText = '';
      if (res.ok) {
        const data = await res.json();
        replyText = data.reply;
      } else {
        replyText = getGreeting(detectedLang);
      }

      const elapsedSec = ((performance.now() - startTime) / 1000).toFixed(1) + 's';
      const assistantMsg: Message = {
        sender: 'assistant',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        latency: elapsedSec,
        isStreaming: false,
        language: detectedLang,
      };

      setMessages((prev) => [...prev, assistantMsg]);
      setIsLoading(false);

      handleSpeak(replyText, detectedLang);
    } catch (err: any) {
      if (err?.name === 'AbortError') {
        // User aborted/stopped the request deliberately
        return;
      }
      console.error(err);
      setIsLoading(false);
      const elapsedSec = ((performance.now() - startTime) / 1000).toFixed(1) + 's';
      const fallbackReply = getGreeting(detectedLang);

      setMessages((prev) => [
        ...prev,
        {
          sender: 'assistant',
          text: fallbackReply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          latency: elapsedSec,
          isStreaming: false,
          language: detectedLang,
        },
      ]);
      handleSpeak(fallbackReply, detectedLang);
    }
  };

  // Language suggestions tailored to active languages
  const suggestedQuestions: Record<LanguageCode, string[]> = {
    EN: [
      'How can I rapidly increase Soil Organic Carbon (SOC)?',
      'What is the current credit price and how does instant UPI work?',
      'How does AWD in paddy cultivation cut methane and yield credits?',
      'How does satellite sensing couple with the 60cm sub-soil probe?',
    ],
    TA: [
      'மண் கரிம கார்பனை எவ்வாறு விரைவாக அதிகரிப்பது?',
      'தற்போதைய 1 டன் கார்பன் கிரெடிட் விலை மற்றும் UPI பணம்?',
      'நெல் பயிரில் மீத்தேன் வாயுவை குறைப்பது எப்படி?',
      'செயற்கைக்கோள் மற்றும் நிலத்தடி சென்சார் எவ்வாறு இணைகிறது?',
    ],
    UR: [
      'مٹی میں نامیاتی کاربن کیسے بڑھائیں؟',
      'کاربن کریڈٹ کی موجودہ قیمت اور فوری UPI ادائیگی کیا ہے؟',
      'دھان کی فصل میں میتھین گیس کیسے کم کریں؟',
      'سیٹلائٹ اور زیرِ زمین سینسر کا باہمی رابطہ کیسے ہوتا ہے؟',
    ],
    HI: [
      'मृदा जैविक कार्बन तेजी से कैसे बढ़ाएं?',
      'वर्तमान कार्बन क्रेडिट का मूल्य क्या है और UPI भुगतान कैसे मिलता है?',
      'धान की खेती में मीथेन उत्सर्जन कैसे कम करें?',
      'उपग्रह और उप-मृदा सेंसर का संयोजन कैसे कार्य करता है?',
    ],
    TE: [
      'మట్టిలో సేంద్రీయ కార్బన్‌ను ఎలా పెంచాలి?',
      'ప్రస్తుత కార్బన్ క్రెడిట్ ధర ఎంత మరియు UPI చెల్లింపు ఎలా వస్తుంది?',
      'వరి పంటలో మీథేన్ ఉద్గారాలను ఎలా తగ్గించాలి?',
    ],
    ML: [
      'മണ്ണിലെ കാർബൺ വർദ്ധിപ്പിക്കാൻ എന്ത് ചെയ്യണം?',
      'നിലവിലെ കാർബൺ ക്രെഡിറ്റ് വില എത്രയാണ്?',
    ],
    KN: [
      'ಮಣ್ಣಿನ ಇಂಗಾಲವನ್ನು ಹೇಗೆ ಹೆಚ್ಚಿಸುವುದು?',
      'ಪ್ರಸ್ತುತ ಕಾರ್ಬನ್ ಕ್ರೆಡಿಟ್ ಬೆಲೆ ಎಷ್ಟು?',
    ],
  };

  const activeQuestions = suggestedQuestions[conversationLang] || suggestedQuestions.EN;

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          className="bg-white border border-slate-200 rounded-3xl w-full max-w-3xl shadow-2xl overflow-hidden flex flex-col h-[670px] max-h-[94vh]"
        >
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-emerald-700 via-teal-700 to-cyan-800 text-white flex flex-col gap-3 shadow-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-white/15 text-white ring-1 ring-white/30">
                  <Sparkles className="w-5 h-5 text-emerald-200 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-base tracking-tight">
                      CarbonSense Voice Assistant
                    </h3>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-300 text-slate-950 font-bold uppercase tracking-wider">
                      Female Voice
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-emerald-100 mt-0.5 font-mono">
                    <span className="flex items-center gap-1 font-bold text-emerald-200">
                      👩 Voice: {selectedVoiceModel}
                    </span>
                    <span>•</span>
                    <span className="truncate max-w-[220px]" title={activeVoiceName}>
                      {activeVoiceName || 'Online'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Voice Settings Drawer, Stop, Close */}
              <div className="flex items-center gap-2">
                {/* Voice Model Selector Drawer Toggle */}
                <button
                  onClick={() => setShowVoiceSettings(!showVoiceSettings)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    showVoiceSettings
                      ? 'bg-white text-emerald-800 shadow'
                      : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                  title="Select Female Voice Model (Vega, Nova, Ursa, Eclipse, Capella, Lyra)"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Voice Models</span>
                </button>

                {/* Instant Interrupt / Stop Button */}
                {isSpeaking || isLoading ? (
                  <button
                    onClick={handleHaltSpeech}
                    className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold font-mono flex items-center gap-1.5 shadow-lg animate-pulse transition-all"
                    title="Halt Speech Output Instantly"
                  >
                    <Square className="w-3.5 h-3.5 fill-current" />
                    <span>STOP</span>
                  </button>
                ) : (
                  <button
                    onClick={handleTestPronunciation}
                    className="px-3 py-1.5 rounded-xl bg-emerald-500/80 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow transition-all hidden sm:flex"
                    title="Test female voice pronunciation"
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
                    <span>Test Voice</span>
                  </button>
                )}

                <button
                  onClick={onClose}
                  className="p-1.5 rounded-xl hover:bg-white/20 text-white transition-colors ml-1"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Dynamic Active Languages Selector Bar with Vocal Feedback & Hear Again */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/15 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="text-emerald-200 text-[11px] font-bold flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Active Language:</span>
                </span>

                {/* Hear Language Announcement Again Button */}
                <button
                  onClick={() => {
                    handleHaltSpeech();
                    playLanguageChangeAnnouncement(conversationLang, {
                      voiceModel: selectedVoiceModel,
                      onStart: () => setIsSpeaking(true),
                      onEnd: () => setIsSpeaking(false),
                    });
                  }}
                  className="px-2 py-0.5 rounded-lg bg-emerald-500/80 hover:bg-emerald-500 text-slate-950 font-bold text-[10px] flex items-center gap-1 transition-all cursor-pointer shadow-sm"
                  title="Hear vocal confirmation again in this language"
                >
                  <Volume2 className="w-3 h-3" />
                  <span>{LANGUAGE_CHANGE_ANNOUNCEMENTS[conversationLang]?.againLabel || '🔊 Hear Again'}</span>
                </button>

                {/* Immediate Return to English when user is in Tamil or other language */}
                {conversationLang !== 'EN' && (
                  <button
                    onClick={() => {
                      handleHaltSpeech();
                      setConversationLang('EN');
                      if (setLanguage) setLanguage('EN');
                      playLanguageChangeAnnouncement('EN', {
                        voiceModel: selectedVoiceModel,
                        onStart: () => setIsSpeaking(true),
                        onEnd: () => setIsSpeaking(false),
                      });
                    }}
                    className="px-2 py-0.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-[10px] flex items-center gap-1 transition-all cursor-pointer animate-pulse"
                    title="Switch immediately to English"
                  >
                    <span>🇬🇧 English</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1 flex-wrap">
                {(
                  [
                    { code: 'EN', label: 'English', flag: '🇬🇧' },
                    { code: 'TA', label: 'தமிழ்', flag: '🇮🇳' },
                    { code: 'HI', label: 'हिंदी', flag: '🇮🇳' },
                    { code: 'UR', label: 'اردو', flag: '🇵🇰' },
                    { code: 'TE', label: 'తెలుగు', flag: '🇮🇳' },
                    { code: 'ML', label: 'മലയാളം', flag: '🇮🇳' },
                    { code: 'KN', label: 'ಕನ್ನಡ', flag: '🇮🇳' },
                  ] as const
                ).map((l) => {
                  const isSelected = conversationLang === l.code;
                  return (
                    <button
                      key={l.code}
                      onClick={() => {
                        handleHaltSpeech();
                        setConversationLang(l.code);
                        if (setLanguage) {
                          setLanguage(l.code);
                        }
                        playLanguageChangeAnnouncement(l.code, {
                          voiceModel: selectedVoiceModel,
                          onStart: () => setIsSpeaking(true),
                          onEnd: () => setIsSpeaking(false),
                        });
                      }}
                      className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1 cursor-pointer ${
                        isSelected
                          ? 'bg-white text-slate-900 shadow-md font-extrabold ring-2 ring-emerald-300'
                          : 'bg-white/10 hover:bg-white/20 text-white'
                      }`}
                      title={`Switch conversation & app language to ${l.label}`}
                    >
                      <span className="text-[10px]">{l.flag}</span>
                      <span>{l.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Female Voice Model Selector Drawer (Vega, Nova, Ursa, Eclipse, Capella, Lyra) */}
          {showVoiceSettings && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="p-4 bg-emerald-50/95 border-b border-emerald-200 text-slate-800 text-xs shadow-inner space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-emerald-900 text-xs uppercase tracking-wider font-mono">
                  <User className="w-4 h-4 text-emerald-600" />
                  <span>Assigned Female Voice Model:</span>
                </div>
                <button
                  onClick={handleTestPronunciation}
                  className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center gap-1 text-xs"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Preview Tone</span>
                </button>
              </div>

              {/* 6 Female Voice Option Cards as instructed */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {(Object.keys(FEMALE_VOICE_MODELS) as FemaleVoiceModel[]).map((vKey) => {
                  const v = FEMALE_VOICE_MODELS[vKey];
                  const isSelected = selectedVoiceModel === vKey;

                  return (
                    <button
                      key={vKey}
                      onClick={() => {
                        setSelectedVoiceModel(vKey);
                        handleHaltSpeech();
                      }}
                      className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'bg-white border-emerald-600 ring-2 ring-emerald-500 shadow-md'
                          : 'bg-white/70 hover:bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-slate-900 text-xs flex items-center gap-1">
                          <span>👩 {v.id}</span>
                        </span>
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                      </div>
                      <p className="text-[10px] text-slate-500 leading-tight">
                        {v.tone}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="text-[11px] text-slate-500 font-mono flex items-center justify-between pt-1">
                <span>Selected: Female tone with {FEMALE_VOICE_MODELS[selectedVoiceModel].pitch}x pitch tuning</span>
                <span className="text-emerald-700 font-bold">Strictly Non-Male Audio Output</span>
              </div>
            </motion.div>
          )}

          {/* Active Audio Wave Bar with Instant Stop Control */}
          {isSpeaking && (
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-4 py-2 text-xs flex items-center justify-between font-mono shadow-md animate-pulse">
              <div className="flex items-center gap-3">
                <span className="flex gap-1 items-end h-3.5">
                  <span className="w-1 bg-white rounded-full animate-bounce h-2" />
                  <span className="w-1 bg-white rounded-full animate-bounce h-3.5 delay-100" />
                  <span className="w-1 bg-white rounded-full animate-bounce h-2 delay-200" />
                </span>
                <span>
                  Speaking in {conversationLang} ({selectedVoiceModel} Female Voice)...
                </span>
              </div>

              <button
                onClick={handleHaltSpeech}
                className="px-2.5 py-1 rounded-lg bg-rose-700 hover:bg-rose-800 text-white font-bold text-xs flex items-center gap-1 shadow"
                title="Halt Speech Output Instantly"
              >
                <Square className="w-3 h-3 fill-current" />
                <span>HALT SPEECH</span>
              </button>
            </div>
          )}

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] sm:max-w-[82%] rounded-2xl p-4 text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-emerald-600 text-white rounded-br-none shadow-md'
                      : msg.wasStopped
                      ? 'bg-rose-50 border border-rose-200 text-rose-900 rounded-bl-none shadow-sm'
                      : 'bg-white border border-slate-200 text-[#1F2937] rounded-bl-none shadow-sm'
                  }`}
                >
                  <div
                    className={`flex items-center justify-between gap-4 mb-1.5 text-[10px] font-mono ${
                      msg.sender === 'user' ? 'text-emerald-100' : 'text-slate-500'
                    }`}
                  >
                    <span className="font-bold uppercase tracking-wider flex items-center gap-1.5">
                      {msg.sender === 'user' ? (
                        'User'
                      ) : (
                        <span className="flex items-center gap-1 text-emerald-700">
                          <span>👩 CarbonSense ({selectedVoiceModel})</span>
                        </span>
                      )}
                      {msg.latency && (
                        <span className="px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 font-mono font-bold text-[9px]">
                          ⚡ {msg.latency}
                        </span>
                      )}
                    </span>
                    <span>{msg.time}</span>
                  </div>

                  <p
                    className={`whitespace-pre-wrap font-sans ${
                      msg.sender === 'user'
                        ? 'text-white'
                        : msg.wasStopped
                        ? 'text-rose-800 font-semibold'
                        : 'text-[#1F2937]'
                    }`}
                  >
                    {msg.text}
                    {msg.isStreaming && (
                      <span className="inline-block w-2 h-3.5 ml-1 bg-emerald-600 animate-pulse rounded-sm align-middle" />
                    )}
                  </p>

                  {msg.sender === 'assistant' && !msg.isStreaming && !msg.wasStopped && (
                    <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
                      <button
                        onClick={() => handleSpeak(msg.text, msg.language || conversationLang)}
                        className="text-xs text-emerald-700 hover:text-emerald-900 font-bold flex items-center gap-1.5 transition-colors"
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>Play ({selectedVoiceModel} Female Voice)</span>
                      </button>

                      <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono">
                        {msg.language && (
                          <span className="text-emerald-700 font-semibold">{msg.language} Dialect</span>
                        )}
                        <span>•</span>
                        <span>Female Tone</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm text-xs text-[#1F2937] flex items-center gap-3">
                  <div className="w-4 h-4 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                  <span>
                    Responding in {conversationLang}...
                  </span>
                  <button
                    onClick={handleHaltSpeech}
                    className="ml-auto px-2 py-1 rounded bg-rose-100 hover:bg-rose-200 text-rose-700 font-mono font-bold text-[10px]"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions for Active Language */}
          <div className="p-3 bg-white border-t border-slate-200 overflow-x-auto whitespace-nowrap space-x-2 flex">
            {activeQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => handleSendQuery(q)}
                className="px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 text-xs font-medium transition-colors inline-block flex-shrink-0"
              >
                💡 {q}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className="p-3 sm:p-4 bg-white border-t border-slate-200 flex items-center gap-2">
            <button
              onClick={handleToggleListening}
              className={`p-3 rounded-2xl border transition-all ${
                isListening
                  ? 'bg-rose-600 text-white border-rose-700 animate-pulse shadow-lg'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
              }`}
              title={isListening ? 'Listening... Tap to Stop' : `Tap to Speak in ${conversationLang}`}
            >
              {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendQuery()}
              placeholder={
                conversationLang === 'TA'
                  ? 'தமிழில் கேள்வி கேளுங்கள் (அல்லது "நிறுத்து" என தட்டச்சு செய்யவும்)...'
                  : conversationLang === 'UR'
                  ? 'اردو میں سوال پوچھیں (یا "روکو" لکھیں)...'
                  : conversationLang === 'HI'
                  ? 'हिंदी में प्रश्न पूछें (या "रुको" टाइप करें)...'
                  : conversationLang === 'TE'
                  ? 'తెలుగులో ప్రశ్న అడగండి (లేదా "ఆపు" టైప్ చేయండి)...'
                  : conversationLang === 'ML'
                  ? 'മലയാളത്തിൽ ചോദിക്കൂ (അല്ലെങ്കിൽ "നിർത്തുക" എന്ന് ടൈപ്പ് ചെയ്യൂ)...'
                  : conversationLang === 'KN'
                  ? 'ಕನ್ನಡದಲ್ಲಿ ಕೇಳಿ (ಅಥವಾ "ನಿಲ್ಲಿಸಿ" ಎಂದು ಟೈಪ್ ಮಾಡಿ)...'
                  : 'Ask in English, Tamil, Hindi, Urdu, Telugu, Malayalam, Kannada...'
              }
              className="flex-1 px-4 py-2.5 rounded-2xl bg-slate-100 border border-slate-300 text-slate-900 text-sm focus:border-emerald-500 focus:outline-none focus:bg-white transition-colors"
            />

            {isSpeaking || isLoading ? (
              <button
                onClick={handleHaltSpeech}
                className="px-5 py-2.5 rounded-2xl bg-rose-600 text-white font-bold text-sm hover:bg-rose-700 transition-colors flex items-center gap-2 shadow"
                title="Halt Speech Instantly"
              >
                <Square className="w-4 h-4 fill-current" />
                <span>Stop</span>
              </button>
            ) : (
              <button
                onClick={() => handleSendQuery()}
                disabled={!inputText.trim()}
                className="px-5 py-2.5 rounded-2xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 disabled:opacity-40 transition-colors flex items-center gap-2 shadow"
              >
                <Send className="w-4 h-4" />
                <span>Send</span>
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
