import { motion } from 'motion/react';
import { Compass, ShieldCheck, Zap, Globe } from 'lucide-react';

const SERVICES = [
  {
    icon: <Compass size={32} />,
    title: "Global Acquisition",
    desc: "Unrivaled access to off-market estates in the world's most sought-after prime locations."
  },
  {
    icon: <ShieldCheck size={32} />,
    title: "Asset Management",
    desc: "Discreet and sophisticated management of your luxury real estate portfolio."
  },
  {
    icon: <Zap size={32} />,
    title: "Digital Concierge",
    desc: "Seamless, technology-driven transaction and viewing experiences for the modern owner."
  },
  {
    icon: <Globe size={32} />,
    title: "Relocation Strategy",
    desc: "End-to-end support for international moves, including legal and cultural integration."
  }
];

export default function Services() {
  return (
    <section id="concierge" className="py-32 bg-editorial-paper text-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-editorial-accent uppercase tracking-[0.4em] text-xs font-bold block mb-4">Core Expertise</span>
              <h2 className="text-5xl md:text-7xl font-display leading-[1] mb-8">SERVICES FOR THE <span className="italic">DISCERNING</span></h2>
              <p className="text-white/60 font-light text-lg leading-relaxed mb-10">
                LUCKNAVI HOMES & PROPERTY delivers a lifestyle ecosystem designed to protect and enhance your most valuable real estate investments in Lucknow.
              </p>
              <button className="px-10 py-5 border border-white/20 font-bold uppercase tracking-widest text-[10px] hover:bg-editorial-accent hover:text-white transition-all duration-500">
                Our Methodology
              </button>
            </motion.div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 editorial-card rounded-2xl group"
              >
                <div className="text-editorial-accent mb-6 group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-500">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-display font-bold mb-4 uppercase">{service.title}</h3>
                <p className="text-white/50 text-sm font-light leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
