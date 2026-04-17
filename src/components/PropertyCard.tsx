import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Ruler, BedDouble, Bath, ArrowUpRight, Play } from 'lucide-react';
import React, { useState } from 'react';
import VideoModal from './VideoModal';

interface PropertyProps {
  title: string;
  location: string;
  price: string;
  image: string;
  videoUrl?: string;
  sqft: string;
  beds: number;
  baths: number;
}

export default function PropertyCard({ property }: { property: PropertyProps }) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative group cursor-pointer"
    >
      <div 
        style={{ transform: "translateZ(50px)" }}
        className="relative aspect-3/4 overflow-hidden rounded-3xl editorial-card"
      >
        <img 
          src={property.image} 
          alt={property.title}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110 group-hover:brightness-50"
          referrerPolicy="no-referrer"
        />
        
        {/* Overlay Info */}
        <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-500">
           <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest text-white border border-white/30">
                Exclusive Volume
              </span>
              <div className="flex gap-2">
                {property.videoUrl && (
                  <button 
                    onClick={(e) => { e.stopPropagation(); setIsVideoOpen(true); }}
                    className="w-10 h-10 rounded-full bg-editorial-accent flex items-center justify-center border border-white/20 hover:scale-110 transition-transform"
                    title="Watch Video Tour"
                  >
                    <Play size={18} fill="currentColor" />
                  </button>
                )}
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                  <ArrowUpRight size={18} />
                </div>
              </div>
           </div>
           
           <h3 className="text-3xl font-display font-bold mb-1 text-white uppercase tracking-tight">{property.title}</h3>
           <p className="text-sm font-light text-white/60 mb-6 uppercase tracking-widest">{property.location}</p>
           
           <div className="flex items-center gap-6 pt-6 border-t border-white/10 text-white">
              <div className="flex items-center gap-2">
                <BedDouble size={16} className="text-editorial-accent" />
                <span className="text-sm font-medium">{property.beds}</span>
              </div>
              <div className="flex items-center gap-2">
                <Bath size={16} className="text-editorial-accent" />
                <span className="text-sm font-medium">{property.baths}</span>
              </div>
              <div className="flex items-center gap-2">
                <Ruler size={16} className="text-editorial-accent" />
                <span className="text-sm font-medium">{property.sqft}</span>
              </div>
           </div>
        </div>

        {/* Dynamic Static Info */}
        <div className="absolute top-6 right-6 opacity-100 group-hover:opacity-0 transition-opacity duration-300">
            <div className="bg-editorial-accent/90 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
              <span className="text-sm font-bold tracking-tighter text-white">{property.price}</span>
            </div>
        </div>
      </div>
      
      {property.videoUrl && (
        <VideoModal 
          isOpen={isVideoOpen}
          onClose={() => setIsVideoOpen(false)}
          videoUrl={property.videoUrl}
          title={property.title}
        />
      )}
    </motion.div>
  );
}
