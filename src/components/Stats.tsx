import { motion } from 'motion/react';

const STATS = [
  { label: "Residential Plots", value: "250+", sub: "Premium Sectors Only" },
  { label: "Families Served", value: "500+", sub: "In Lucknow Region" },
  { label: "Years Excellence", value: "15+", sub: "Trusted Track Record" },
  { label: "Consultations", value: "24/7", sub: "Priority Client Support" }
];

export default function Stats() {
  return (
    <div className="bg-editorial-accent/5 py-20 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center lg:text-left"
            >
              <div className="text-3xl lg:text-5xl font-display font-bold mb-3 text-white">
                {stat.value}
              </div>
              <div className="text-[10px] uppercase tracking-[0.3em] font-bold text-editorial-accent mb-2">
                {stat.label}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-white/30 font-light">
                {stat.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
