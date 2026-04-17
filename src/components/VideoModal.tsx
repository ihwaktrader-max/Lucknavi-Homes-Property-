import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
  title: string;
}

export default function VideoModal({ isOpen, onClose, videoUrl, title }: VideoModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/95 backdrop-blur-xl"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-6xl aspect-video bg-editorial-paper rounded-3xl border border-white/10 overflow-hidden shadow-2xl"
          >
            <div className="absolute top-6 left-8 z-10">
              <h3 className="text-xl md:text-2xl font-display font-bold text-white uppercase tracking-widest">{title} — Video Tour</h3>
            </div>
            
            <button 
              onClick={onClose}
              className="absolute top-6 right-8 z-10 p-2 bg-white/10 hover:bg-editorial-accent rounded-full text-white transition-colors"
            >
              <X size={24} />
            </button>

            <div className="w-full h-full pt-20">
              <video 
                src={videoUrl} 
                controls 
                autoPlay 
                className="w-full h-full object-contain"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
