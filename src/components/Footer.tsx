import { motion } from 'motion/react';
import { Instagram, Twitter, Linkedin, ArrowRight } from 'lucide-react';
import ContactForm from './ContactForm';

export default function Footer() {
  return (
    <footer id="about" className="pt-32 pb-12 px-8 bg-black/40 text-white overflow-hidden backdrop-blur-xl">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start mb-32">
          
          <div className="lg:col-span-5">
             <h2 className="text-6xl md:text-8xl font-display font-medium leading-none mb-12 text-gradient">
                LET'S BUILD <br /> YOUR <span className="italic">LEGACY.</span>
             </h2>
             <div className="flex items-center gap-8 mb-12">
                {[
                  {icon: <Instagram />, label: 'Instagram', href: 'https://www.instagram.com/lucknavi_homes_and_property/'}, 
                  {icon: <Linkedin />, label: 'LinkedIn', href: '#'}, 
                  {icon: <Twitter />, label: 'Twitter', href: '#'}
                ].map((social, i) => (
                  <motion.a 
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -5, color: '#E53E3E' }}
                    className="text-white/40 transition-colors"
                  >
                    {social.icon}
                  </motion.a>
                ))}
             </div>

             <div className="grid grid-cols-2 gap-12 pt-12 border-t border-white/5">
                <div className="flex flex-col gap-6">
                   <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-editorial-accent">Offices</span>
                   <div className="flex flex-col gap-4 text-sm font-light text-white/50">
                      <p>Lucknow — Gomti Nagar</p>
                      <p>Lucknow — Hazratganj</p>
                      <p>Lucknow — Indira Nagar</p>
                   </div>
                </div>
                <div className="flex flex-col gap-6">
                   <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-editorial-accent">Contact</span>
                   <div className="flex flex-col gap-4 text-sm font-light text-white/50">
                      <p>lucknavihomesproperty@gmail.com</p>
                      <p>+91 8881510735</p>
                      <p>Consultation Available 24/7</p>
                   </div>
                </div>
             </div>
          </div>

          <div className="lg:col-span-7">
             <div className="p-10 editorial-card rounded-3xl border border-white/10 bg-white/5">
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-editorial-accent block mb-8 text-center md:text-left">Send a Direct Inquiry</span>
                <ContactForm />
             </div>
          </div>
        </div>

        <div className="relative">
           <motion.h1 
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 0.1, y: 0 }}
              viewport={{ once: true }}
              className="text-[15vw] font-display font-medium leading-none text-center select-none whitespace-nowrap text-editorial-paper"
           >
              LUCKNAVI HOMES & PROPERTY
           </motion.h1>
        </div>

        <div className="mt-12 flex flex-col md:row items-center justify-between border-t border-white/5 pt-12 text-[10px] uppercase tracking-[0.3em] font-medium text-white/30">
           <p>© 2026 LUCKNAVI HOMES & PROPERTY. A FAMILY MEMBER OF CASA INDIA PVT LTD.</p>
           <div className="flex gap-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-editorial-accent transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-editorial-accent transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-editorial-accent transition-colors">Accessibility</a>
           </div>
        </div>
      </div>
    </footer>
  );
}
