import { motion, useScroll, useTransform } from 'motion/react';
import { MousePointer2, ChevronDown } from 'lucide-react';
import { useRef } from 'react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  const y1 = useTransform(scrollY, [0, 500], [0, -100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with 3D Parallax */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0 scale-110"
      >
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6199f74a09?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury architectural exterior"
          className="w-full h-full object-cover saturate-50 opacity-80"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-editorial-paper/40 backdrop-blur-[2px]" />
      </motion.div>

      {/* Floating Elements for 3D depth */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotateZ: [0, 2, 0]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/12 w-64 h-80 rounded-2xl overflow-hidden editorial-card p-1 z-10 hidden lg:block"
      >
        <img 
          src="https://images.unsplash.com/photo-1600607687940-4e5a994239b3?auto=format&fit=crop&q=80&w=1000" 
          alt="Interior detail"
          className="w-full h-full object-cover rounded-xl"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <motion.div
        animate={{ 
          y: [0, 20, 0],
          rotateZ: [0, -2, 0]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/12 w-80 h-64 rounded-2xl overflow-hidden editorial-card p-1 z-10 hidden lg:block"
      >
        <img 
          src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1000" 
          alt="Modern poolside"
          className="w-full h-full object-cover rounded-xl"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 mb-6 border border-editorial-accent/50 rounded-full text-editorial-accent text-[10px] font-bold uppercase tracking-[0.3em] bg-editorial-accent/5">
            YOUR DREAM HOME HERE
          </span>
          <h1 className="text-6xl md:text-9xl font-display font-bold leading-[0.9] mb-8 text-white text-center tracking-tight">
            LUCKNAVI HOMES <br /> <span className="text-white/80">& PROPERTY</span>
          </h1>
          <p className="text-xs md:text-sm text-editorial-accent font-bold tracking-[0.4em] uppercase mb-12 text-center">
            A FAMILY MEMBER OF CASA INDIA PVT LTD
          </p>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto font-light leading-relaxed mb-12 text-center">
            Professional real estate advisors in Lucknow, specializing in residential plots, luxury villas, and premium commercial spaces.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <button className="px-10 py-5 bg-editorial-ink text-white font-bold uppercase tracking-widest text-[10px] rounded-sm hover:bg-editorial-accent transition-colors duration-500 shadow-2xl shadow-editorial-ink/20">
              Inquire Now
            </button>
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="w-12 h-12 rounded-full border border-editorial-ink/20 flex items-center justify-center group-hover:bg-editorial-ink group-hover:text-white transition-all duration-300">
                <MousePointer2 size={18} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-editorial-ink/40 group-hover:text-editorial-ink transition-colors">Private Viewing</span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-editorial-ink/20"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] font-medium">Volume XII Discovery</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
