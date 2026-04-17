import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { db, collection, addDoc, serverTimestamp, handleFirestoreError, OperationType } from '../lib/firebase';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      const path = 'inquiries';
      await addDoc(collection(db, path), {
        ...formData,
        createdAt: serverTimestamp()
      });
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      setStatus('error');
      setErrorMessage('Failed to send inquiry. Please try again.');
      handleFirestoreError(error, OperationType.WRITE, 'inquiries');
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Full Name</label>
            <input 
              required
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-sm focus:outline-none focus:border-editorial-accent transition-colors"
              placeholder="Your Name"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Email Address</label>
            <input 
              required
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-sm focus:outline-none focus:border-editorial-accent transition-colors"
              placeholder="email@example.com"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Phone Number (Optional)</label>
          <input 
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-sm focus:outline-none focus:border-editorial-accent transition-colors"
            placeholder="+91..."
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Your Message</label>
          <textarea 
            required
            rows={4}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-sm focus:outline-none focus:border-editorial-accent transition-colors resize-none"
            placeholder="Tell us about the property you are looking for..."
          />
        </div>

        <button 
          disabled={status === 'submitting'}
          type="submit"
          className={`flex items-center justify-center gap-3 py-4 rounded-xl font-bold uppercase tracking-[0.3em] text-[10px] transition-all duration-500 ${
            status === 'success' ? 'bg-green-600' : 'bg-editorial-accent hover:shadow-lg hover:shadow-editorial-accent/20'
          }`}
        >
          {status === 'idle' && (
            <>Send Inquiry <Send size={14} /></>
          )}
          {status === 'submitting' && (
            <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
          )}
          {status === 'success' && (
            <>Sent Successfully <CheckCircle2 size={14} /></>
          )}
          {status === 'error' && (
            <>Try Again <AlertCircle size={14} /></>
          )}
        </button>

        {status === 'error' && (
          <p className="text-[10px] text-red-500 text-center tracking-widest uppercase">{errorMessage}</p>
        )}
      </form>
    </div>
  );
}
