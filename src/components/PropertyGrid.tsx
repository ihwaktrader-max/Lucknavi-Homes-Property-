import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import PropertyCard from './PropertyCard';
import { db, collection, query, orderBy, onSnapshot } from '../lib/firebase';

const MOCK_PROPERTIES = [
  {
    title: "Heritage Manor",
    location: "Hazratganj, Lucknow",
    price: "₹8.5 Cr",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1000",
    sqft: "6,500 sq ft",
    beds: 5,
    baths: 6,
    videoUrl: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4'
  },
  {
    title: "Modern Oasis",
    location: "Gomti Nagar Extension, Lucknow",
    price: "₹4.2 Cr",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000",
    sqft: "4,200 sq ft",
    beds: 4,
    baths: 4,
  },
  {
    title: "Grand Residency",
    location: "Indira Nagar, Lucknow",
    price: "₹3.8 Cr",
    image: "https://images.unsplash.com/photo-1600585154526-990dcea4db0d?auto=format&fit=crop&q=80&w=1000",
    sqft: "3,800 sq ft",
    beds: 4,
    baths: 3,
  },
  {
    title: "Skyline Penthouse",
    location: "Sushant Golf City, Lucknow",
    price: "₹5.5 Cr",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1000",
    sqft: "5,500 sq ft",
    beds: 3,
    baths: 4,
  }
];

export default function PropertyGrid() {
  const [properties, setProperties] = useState<any[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'properties'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const dynamicProps = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProperties(dynamicProps.length > 0 ? dynamicProps : MOCK_PROPERTIES);
    }, (error) => {
      console.error("Firestore error:", error);
      setProperties(MOCK_PROPERTIES); // Fallback on error
    });
    return () => unsubscribe();
  }, []);

  return (
    <section id="portfolio" className="py-32 px-8 max-w-[1600px] mx-auto bg-editorial-paper">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-editorial-accent uppercase tracking-[0.4em] text-xs font-bold block mb-4">Curated Portfolio</span>
          <h2 className="text-5xl md:text-7xl font-display leading-[0.9] text-white">MASTERPIECES OF <br /> MODERN <span className="italic">LIVING</span></h2>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="max-w-md text-white/50 text-right font-light leading-relaxed hidden lg:block"
        >
          A selection of private listings that redefine architectural boundaries and aesthetic possibilities in Lucknow.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {properties.map((prop, i) => (
          <motion.div
            key={prop.id || i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
          >
            <PropertyCard property={prop} />
          </motion.div>
        ))}
      </div>

      <div className="mt-24 border-t border-white/5 pt-12 flex justify-center">
         <button className="group flex items-center gap-4 text-xs font-bold uppercase tracking-[0.4em] text-white/40 hover:text-white transition-colors">
            View All Properties
            <div className="w-12 h-[1px] bg-white/10 group-hover:w-20 group-hover:bg-luxury-gold transition-all duration-500" />
         </button>
      </div>
    </section>
  );
}
