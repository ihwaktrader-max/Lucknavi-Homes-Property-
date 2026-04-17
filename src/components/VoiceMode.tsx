import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Mic, MicOff, Waves, Volume2 } from 'lucide-react';
import { ai } from '../lib/gemini';
import { Modality } from '@google/genai';

export default function VoiceMode() {
  const [isActive, setIsActive] = useState(false);
  const [transcription, setTranscription] = useState('');
  const [status, setStatus] = useState<'idle' | 'connecting' | 'listening' | 'speaking'>('idle');
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startVoice = async () => {
    try {
      setStatus('connecting');
      setIsActive(true);

      audioContextRef.current = new AudioContext({ sampleRate: 16000 });
      
      const session = await ai.live.connect({
        model: "gemini-3.1-flash-live-preview",
        callbacks: {
          onopen: () => {
            console.log('Live API connected');
            setStatus('listening');
            startMic();
          },
          onmessage: async (msg: any) => {
            if (msg.serverContent?.modelTurn) {
              const audioData = msg.serverContent.modelTurn.parts[0]?.inlineData?.data;
              if (audioData) {
                playAudio(audioData);
              }
            }
            if (msg.serverContent?.interrupted) {
              // Handle interruption
            }
          },
          onclose: () => {
            stopVoice();
          },
          onerror: (err) => {
            console.error('Live API error:', err);
            stopVoice();
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } }
          },
          systemInstruction: "You are a professional real estate voice assistant for Lucknavi Homes & Property. Speak naturally and helpfully about Lucknow properties."
        }
      });

      sessionRef.current = session;
    } catch (error) {
      console.error('Failed to start voice session:', error);
      stopVoice();
    }
  };

  const startMic = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      const source = audioContextRef.current!.createMediaStreamSource(stream);
      const processor = audioContextRef.current!.createScriptProcessor(4096, 1, 1);
      
      source.connect(processor);
      processor.connect(audioContextRef.current!.destination);

      processor.onaudioprocess = (e) => {
        if (!isActive || !sessionRef.current) return;
        
        const inputData = e.inputBuffer.getChannelData(0);
        // Convert Float32 to Int16 PCM
        const pcmData = new Int16Array(inputData.length);
        for (let i = 0; i < inputData.length; i++) {
          pcmData[i] = Math.max(-1, Math.min(1, inputData[i])) * 0x7FFF;
        }
        
        // Convert to Base64
        const base64Data = btoa(String.fromCharCode(...new Uint8Array(pcmData.buffer)));
        
        sessionRef.current.sendRealtimeInput({
          audio: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
        });
      };
    } catch (err) {
      console.error('Mic access error:', err);
    }
  };

  const playAudio = async (base64Audio: string) => {
    setStatus('speaking');
    const binary = atob(base64Audio);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    
    // Convert PCM to Float32 for playback
    const pcm = new Int16Array(bytes.buffer);
    const float32 = new Float32Array(pcm.length);
    for (let i = 0; i < pcm.length; i++) float32[i] = pcm[i] / 0x7FFF;
    
    const buffer = audioContextRef.current!.createBuffer(1, float32.length, 16000);
    buffer.getChannelData(0).set(float32);
    
    const source = audioContextRef.current!.createBufferSource();
    source.buffer = buffer;
    source.connect(audioContextRef.current!.destination);
    source.onended = () => {
      setStatus('listening');
    };
    source.start();
  };

  const stopVoice = () => {
    setIsActive(false);
    setStatus('idle');
    if (sessionRef.current) sessionRef.current.close();
    if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    if (audioContextRef.current) audioContextRef.current.close();
    sessionRef.current = null;
    streamRef.current = null;
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-12 h-full">
      <div className="relative">
        <motion.div
          animate={isActive ? { scale: [1, 1.2, 1], opacity: [0.1, 0.4, 0.1] } : {}}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute inset-0 bg-editorial-accent rounded-full blur-3xl"
        />
        <button
          onClick={isActive ? stopVoice : startVoice}
          className={`relative w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 shadow-2xl ${
            isActive ? 'bg-editorial-accent text-white' : 'bg-white/5 text-white/40'
          }`}
        >
          {isActive ? <Mic size={48} /> : <MicOff size={48} />}
        </button>
      </div>

      <div className="text-center space-y-4">
        <h4 className="text-2xl font-display font-bold uppercase tracking-widest">
          {status === 'idle' && 'Tap to Start Voice Call'}
          {status === 'connecting' && 'Connecting...'}
          {status === 'listening' && 'Listening...'}
          {status === 'speaking' && 'AI is Speaking'}
        </h4>
        <p className="text-white/40 text-sm max-w-xs mx-auto uppercase tracking-widest">
          {isActive ? 'Speak now to consult with our AI Expert' : 'Instant voice guidance for your Lucknow property search'}
        </p>
      </div>

      {isActive && (
        <div className="flex gap-2">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ height: status === 'speaking' ? [10, 40, 10] : [10, 20, 10] }}
              transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
              className="w-1 bg-editorial-accent rounded-full"
            />
          ))}
        </div>
      )}
    </div>
  );
}
