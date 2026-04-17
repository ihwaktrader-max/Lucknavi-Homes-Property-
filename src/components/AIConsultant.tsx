import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Mic, MicOff, X, MapPin, Send, Loader2, ExternalLink } from 'lucide-react';
import { getPropertyAdvice } from '../lib/gemini';
import { auth, onAuthStateChanged, User } from '../lib/firebase';
import Markdown from 'react-markdown';
import VoiceMode from './VoiceMode';

export default function AIConsultant() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'chat' | 'voice'>('chat');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string; grounding?: any[] }[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsubscribe();
  }, []);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    const result = await getPropertyAdvice(userMsg, "User is interested in Lucknow real estate.");
    setMessages(prev => [...prev, { role: 'assistant', content: result.text || '', grounding: result.grounding }]);
    setIsTyping(false);
  };

  return (
    <>
      <div className="fixed bottom-8 right-8 z-[100]">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-editorial-accent rounded-full shadow-2xl shadow-editorial-accent/40 flex items-center justify-center text-white"
        >
          <MessageSquare size={28} />
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-8">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-xl"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl h-[80vh] bg-editorial-paper rounded-3xl border border-white/10 overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-editorial-accent/20 rounded-full flex items-center justify-center text-editorial-accent">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold uppercase tracking-widest text-white">AI Property Consultant</h3>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest">Powered by Google Maps Grounding</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setMode('chat')}
                    className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${mode === 'chat' ? 'bg-editorial-accent text-white' : 'bg-white/5 text-white/40'}`}
                  >
                    Smart Chat
                  </button>
                  <button 
                    onClick={() => setMode('voice')}
                    className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${mode === 'voice' ? 'bg-editorial-accent text-white' : 'bg-white/5 text-white/40'}`}
                  >
                    Voice (Live API)
                  </button>
                  <button onClick={() => setIsOpen(false)} className="p-2 text-white/40 hover:text-white transition-colors ml-4">
                    <X size={24} />
                  </button>
                </div>
              </div>

              {/* Chat Area */}
              <div className="flex-1 overflow-y-auto p-8 space-y-6">
                {mode === 'voice' ? (
                  <VoiceMode />
                ) : (
                  <>
                    {messages.length === 0 && (
                      <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                        <div className="w-20 h-20 bg-editorial-accent/10 rounded-full flex items-center justify-center text-editorial-accent mb-4">
                          <MapPin size={40} />
                        </div>
                        <h4 className="text-2xl font-display font-bold text-white">How can I help you find <br /> your next home in Lucknow?</h4>
                        <p className="text-white/40 text-sm max-w-md">Ask me about specific neighborhoods, prices, or amenities nearby. I use real-time data to assist you.</p>
                      </div>
                    )}
                    {messages.map((msg, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                      >
                        <div className={`max-w-[80%] p-6 rounded-2xl ${msg.role === 'user' ? 'bg-editorial-accent text-white rounded-tr-none' : 'bg-white/5 border border-white/10 rounded-tl-none'}`}>
                          <div className="markdown-body text-inherit">
                            <Markdown>{msg.content}</Markdown>
                          </div>
                        </div>
                        {msg.grounding && msg.grounding.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-2">
                             {msg.grounding.map((chunk, idx) => chunk.maps && (
                               <a 
                                 key={idx} 
                                 href={chunk.maps.uri} 
                                 target="_blank" 
                                 rel="noopener noreferrer"
                                 className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-editorial-accent uppercase tracking-widest hover:bg-white/10 transition-colors"
                               >
                                 <MapPin size={10} /> {chunk.maps.title || 'Location'} <ExternalLink size={10} />
                               </a>
                             ))}
                          </div>
                        )}
                      </motion.div>
                    ))}
                    {isTyping && (
                      <div className="flex justify-start">
                        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl rounded-tl-none">
                          <Loader2 className="animate-spin text-editorial-accent" size={20} />
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Input (only for chat mode) */}
              {mode === 'chat' && (
                <div className="p-6 border-t border-white/5 bg-black/20">
                  <div className="flex gap-4">
                    <input 
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                      placeholder="Ask about Gomti Nagar plots or Hazratganj flats..."
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-sm text-white focus:outline-none focus:border-editorial-accent transition-colors"
                    />
                    <button 
                      onClick={handleSend}
                      disabled={!input.trim()}
                      className="p-4 bg-editorial-accent text-white rounded-xl hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100"
                    >
                      <Send size={20} />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
