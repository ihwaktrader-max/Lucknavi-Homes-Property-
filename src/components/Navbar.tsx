import { motion } from 'motion/react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import AuthStatus from './AuthStatus';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2 group cursor-pointer"
      >
        <div className="w-10 h-10 bg-editorial-ink flex items-center justify-center rounded-sm rotate-45 group-hover:rotate-90 transition-transform duration-500">
          <div className="-rotate-45 group-hover:-rotate-90 transition-transform duration-500">
            <span className="font-display font-medium text-editorial-paper text-xl">L</span>
          </div>
        </div>
        <span className="font-display font-medium text-sm md:text-xl tracking-widest uppercase text-editorial-ink">LUCKNAVI HOMES & PROPERTY</span>
      </motion.div>

      <div className="hidden md:flex items-center gap-12 bg-white/10 backdrop-blur-md border border-white/10 px-12 py-3 rounded-full">
        {['Portfolio', 'Developments', 'Concierge', 'About'].map((item, i) => (
          <motion.a
            key={item}
            href={`#${item.toLowerCase()}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="text-xs font-bold text-white uppercase tracking-widest hover:text-editorial-accent transition-colors"
          >
            {item}
          </motion.a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <AuthStatus />
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:flex items-center gap-2 px-6 py-2 bg-editorial-accent text-white font-bold uppercase tracking-widest text-[10px] rounded-full hover:scale-105 transition-transform"
        >
          Enquire Now <ArrowRight size={14} />
        </motion.button>
      </div>

      <button className="md:hidden p-2 text-white" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X /> : <Menu />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 editorial-card mt-2 mx-4 p-8 rounded-2xl md:hidden flex flex-col gap-6"
        >
          {['Portfolio', 'Developments', 'Concierge', 'About'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-lg font-display uppercase tracking-widest text-white">{item}</a>
          ))}
          <button className="w-full py-4 bg-editorial-accent text-white font-bold uppercase tracking-widest rounded-xl">
             Enquire Now
          </button>
        </motion.div>
      )}
    </nav>
  );
}
