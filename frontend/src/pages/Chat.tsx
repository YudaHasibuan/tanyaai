import React, { useState, useRef, useEffect } from 'react';
import { Send, ArrowLeft, Loader2, Heart, Mic, MicOff, Volume2, VolumeX } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PersonaSelector from '../components/PersonaSelector';
import type { Persona } from '../components/PersonaSelector';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  isCrisis?: boolean;
}

const CRISIS_KEYWORDS = ['bunuh diri', 'ingin mati', 'akhiri hidup', 'overdosis', 'menyerah sama hidup', 'tidak kuat lagi hidup'];

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

const WELCOME_MESSAGES: Record<Persona, string> = {
  bestie: 'Heyyy! Aku bestie virtual kamu 💕 Gimana hari ini? Ada yang mau diceritain? Aku siap dengerin kamu sepenuh hati~',
  kakak: 'Halo 🌿 Aku di sini buat dengerin kamu. Cerita aja pelan-pelan, gak ada yang perlu terburu-buru. Apa yang ada di pikiranmu sekarang?',
  motivator: 'HEYY! Kamu dateng ke tempat yang tepat! 🔥 Aku di sini buat bikin kamu makin semangat — apapun yang lagi kamu hadapi, kita hadapin bareng! Cerita donk, ada apa?'
};

const Chat: React.FC = () => {
  const [persona, setPersona] = useState<Persona | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const navigate = useNavigate();

  const handlePersonaSelect = (p: Persona) => {
    setPersona(p);
    setMessages([{ id: 'welcome_msg', text: WELCOME_MESSAGES[p], sender: 'ai' }]);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isListening, isLoading]);

  useEffect(() => {
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.lang = 'id-ID'; 
      recognitionRef.current.interimResults = true;

      recognitionRef.current.onstart = () => setIsListening(true);

      recognitionRef.current.onresult = (event: any) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
        if (finalTranscript) setInput(prev => (prev + ' ' + finalTranscript).trim());
      };

      recognitionRef.current.onerror = () => setIsListening(false);
      recognitionRef.current.onend = () => setIsListening(false);
    }
  }, []);

  const speakText = (text: string) => {
    if (!voiceEnabled || !window.speechSynthesis) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    
    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find(v => v.lang === 'id-ID' || v.lang === 'id_ID');
    if (idVoice) utterance.voice = idVoice;

    utterance.pitch = 1.05;
    utterance.rate = 0.95;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const toggleListen = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      if (SpeechRecognition) {
          recognitionRef.current?.start();
      } else {
          alert("Browser kamu tidak mendukung fitur suara.");
      }
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    if (isListening) recognitionRef.current?.stop();

    const userInput = input.trim();
    const isCrisis = CRISIS_KEYWORDS.some(keyword => userInput.toLowerCase().includes(keyword));

    const userMessage: Message = { id: Date.now().toString(), text: userInput, sender: 'user' };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    if (isCrisis) {
      const crisisMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Aku sangat peduli padamu, dan apa yang kamu rasakan itu penting. Silakan hubungi Into The Light Indonesia (119 ext. 8) atau Yayasan Pulih (021) 788-42580. Kamu tidak sendirian.',
        sender: 'ai',
        isCrisis: true
      };
      setMessages((prev) => [...prev, crisisMessage]);
      speakText(crisisMessage.text);
      setIsLoading(false);
      return;
    }

    const history = messages.slice(1).map(msg => ({
      role: msg.sender === 'ai' ? 'model' : 'user',
      parts: [{ text: msg.text }]
    }));

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage.text, history, persona: persona || 'bestie' }),
      });

      if (!response.ok) throw new Error('Network error');

      const data = await response.json();
      const replyText = data.reply || 'Duh maaf, suaranya kurang jelas nih.';
      
      const aiMessage: Message = { id: (Date.now() + 1).toString(), text: replyText, sender: 'ai' };
      setMessages((prev) => [...prev, aiMessage]);
      speakText(replyText);
    } catch (error) {
      const errorMessage: Message = { id: (Date.now() + 1).toString(), text: 'Yah, koneksi kita kayaknya lagi putus bentar. Boleh coba kirim ulang?', sender: 'ai' };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!persona) {
    return (
      <>
        <div className="bg-orbs">
          <div className="orb orb-1"></div>
          <div className="orb orb-2"></div>
        </div>
        <PersonaSelector selected={'bestie'} onSelect={handlePersonaSelect} />
      </>
    );
  }

  return (
    <>
      <div className="bg-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
      </div>

      <div className="page-container" style={{ padding: '0', height: '100vh', display: 'flex', flexDirection: 'column', maxWidth: '800px' }}>
        
        {/* Floating Header */}
        <div className="glass-panel animate-slide-up" style={{ margin: '1rem', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '24px', zIndex: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button onClick={() => navigate('/')} className="btn-icon" style={{ width: 44, height: 44 }}>
              <ArrowLeft size={20} />
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: 48, height: 48, borderRadius: '16px', background: 'linear-gradient(135deg, rgba(56,189,248,0.2), rgba(139,92,246,0.2))', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                 <Heart size={22} color="var(--accent-blue)" />
              </div>
              <div>
                <h2 style={{ fontSize: '1.1rem', marginBottom: '2px', color: '#fff' }}>Teman Curhat AI</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: isSpeaking ? 'var(--accent-blue)' : '#10b981', animation: isSpeaking ? 'pulse-glow 1.5s infinite' : 'none' }}></div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {isSpeaking ? 'Lagi ngomong nih...' : 'Online & Siap nemenin'}
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          <button onClick={() => { window.speechSynthesis.cancel(); setVoiceEnabled(!voiceEnabled); }} className="btn-icon" title={voiceEnabled ? "Mute AI" : "Unmute AI"} style={{ width: 44, height: 44 }}>
            {voiceEnabled ? <Volume2 size={20} color="var(--accent-blue)" /> : <VolumeX size={20} color="var(--text-muted)" />}
          </button>
        </div>

        {/* Chat Area */}
        <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem', maskImage: 'linear-gradient(to bottom, transparent, black 5%, black 95%, transparent)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 1%, black 98%, transparent)' }}>
          {messages.map((msg, idx) => (
            <div key={msg.id} className={`chat-bubble animate-slide-up ${msg.sender === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}`} style={{ alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', animationDelay: `${Math.min(0.3, idx * 0.05)}s` }}>
              {msg.text}
              {msg.isCrisis && (
                <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(239, 68, 68, 0.15)', borderRadius: '12px', borderLeft: '4px solid var(--danger)', fontSize: '0.9rem' }}>
                  <strong style={{ color: '#fff' }}>Kontak Darurat:</strong><br/>
                  ☎️ Into The Light: 119 ext. 8<br/>
                  ☎️ Yayasan Pulih: (021) 788-42580
                </div>
              )}
            </div>
          ))}
          
          {isLoading && (
            <div className="chat-bubble chat-bubble-ai animate-slide-up" style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 20px' }}>
              <Loader2 size={18} color="var(--accent-blue)" style={{ animation: 'spin 1.5s linear infinite' }} />
              <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>Mikirin kamu nih...</span>
            </div>
          )}
          <div ref={messagesEndRef} style={{ height: 20 }} />
        </div>

        {/* Floating Input Area */}
        <div style={{ padding: '0 1rem 1.5rem 1rem', position: 'relative' }}>
            {isListening && (
                <div className="animate-slide-up" style={{ position: 'absolute', top: '-45px', left: '50%', transform: 'translateX(-50%)', background: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '8px 16px', borderRadius: '99px', color: '#f8fafc', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '10px', boxShadow: '0 8px 32px rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)' }}>
                   <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--danger)' }} className="animate-pulse"></div>
                   Mendengarkan suaramu...
                </div>
            )}
            
          <div className="chat-input-wrapper" style={{ padding: '8px 16px' }}>
            <button className={isListening ? 'mic-active' : ''} onClick={toggleListen} style={{ width: 38, height: 38, border: 'none', background: isListening ? 'rgba(239, 68, 68, 0.15)' : 'transparent', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s', flexShrink: 0 }}>
              {isListening ? <MicOff size={20} color="var(--danger)" /> : <Mic size={22} color="var(--text-muted)" style={{ transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-blue)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'} />}
            </button>
            
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isListening ? "Bicara sekarang..." : "Tulis pesanmu di sini..."} 
              className="input-field" 
              style={{ flex: 1, padding: '8px 4px', fontSize: '15.5px' }}
              autoFocus
            />
            
            <button onClick={handleSend} disabled={!input.trim() || isLoading} style={{ width: 42, height: 42, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: input.trim() ? 'pointer' : 'default', transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)', background: input.trim() ? 'var(--chat-user)' : 'transparent', border: 'none', color: input.trim() ? '#fff' : 'rgba(255,255,255,0.2)', boxShadow: input.trim() ? '0 4px 12px rgba(251, 146, 60, 0.3)' : 'none', transform: input.trim() && !isLoading ? 'scale(1)' : 'scale(0.95)', flexShrink: 0 }}>
              {isLoading ? <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} /> : <Send size={18} style={{ transform: input.trim() ? 'translateX(-1px) translateY(1px)' : 'translateX(0) translateY(0)' }} />}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Chat;
