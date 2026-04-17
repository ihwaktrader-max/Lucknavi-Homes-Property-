import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Plus, X, Upload, Video, Image as ImageIcon, Loader2 } from 'lucide-react';
import { auth, db, storage, collection, addDoc, serverTimestamp, ref, uploadBytesResumable, getDownloadURL, onAuthStateChanged, User } from '../lib/firebase';

export default function PropertyAdmin() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({ image: 0, video: 0 });
  
  const [newProperty, setNewProperty] = useState({
    title: '',
    location: '',
    price: '',
    image: '',
    videoUrl: '',
    sqft: '',
    beds: 3,
    baths: 2
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user && user.email === 'ihwaktrader@gmail.com') {
        setIsAdmin(true);
      } else {
        setIsAdmin(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleFileUpload = (file: File, type: 'image' | 'video') => {
    const storageRef = ref(storage, `properties/${Date.now()}_${file.name}`);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on('state_changed', 
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setUploadProgress(prev => ({ ...prev, [type]: progress }));
      }, 
      (error) => {
        console.error('Upload failed:', error);
      }, 
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
          setNewProperty(prev => ({ ...prev, [type === 'image' ? 'image' : 'videoUrl']: downloadURL }));
        });
      }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, 'properties'), {
        ...newProperty,
        createdAt: serverTimestamp()
      });
      setIsOpen(false);
      setNewProperty({
        title: '', location: '', price: '', image: '', videoUrl: '', sqft: '', beds: 3, baths: 2
      });
      setUploadProgress({ image: 0, video: 0 });
    } catch (err) {
      console.error('Error adding property:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!isAdmin) return null;

  return (
    <>
      <div className="fixed bottom-32 right-8 z-[100]">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(true)}
          className="px-6 py-4 bg-white text-editorial-paper rounded-full shadow-2xl font-bold uppercase tracking-widest text-[10px] flex items-center gap-2"
        >
          <Plus size={16} /> Add Property
        </motion.button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-8">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black/90 backdrop-blur-xl"
          />
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative w-full max-w-2xl bg-editorial-paper rounded-3xl border border-white/10 p-10 overflow-hidden"
          >
             <div className="flex justify-between items-center mb-10">
                <h3 className="text-2xl font-display font-bold uppercase tracking-widest text-white">List New Property</h3>
                <button onClick={() => setIsOpen(false)} className="text-white/40 hover:text-white transition-colors">
                  <X size={24} />
                </button>
             </div>

             <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                   <div className="flex flex-col gap-2">
                      <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Property Title</label>
                      <input 
                        required
                        value={newProperty.title}
                        onChange={(e) => setNewProperty({...newProperty, title: e.target.value})}
                        className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-editorial-accent"
                        placeholder="e.g. Royal Villa"
                      />
                   </div>
                   <div className="flex flex-col gap-2">
                      <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Location</label>
                      <input 
                        required
                        value={newProperty.location}
                        onChange={(e) => setNewProperty({...newProperty, location: e.target.value})}
                        className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-editorial-accent"
                        placeholder="Hazratganj, Lucknow"
                      />
                   </div>
                </div>

                <div className="grid grid-cols-3 gap-6">
                   <div className="flex flex-col gap-2">
                      <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Price</label>
                      <input 
                        required
                        value={newProperty.price}
                        onChange={(e) => setNewProperty({...newProperty, price: e.target.value})}
                        className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-editorial-accent"
                        placeholder="₹8.5 Cr"
                      />
                   </div>
                   <div className="flex flex-col gap-2">
                      <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Beds</label>
                      <input type="number" 
                        value={newProperty.beds}
                        onChange={(e) => setNewProperty({...newProperty, beds: parseInt(e.target.value)})}
                        className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none" 
                      />
                   </div>
                   <div className="flex flex-col gap-2">
                      <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Baths</label>
                      <input type="number" 
                        value={newProperty.baths}
                        onChange={(e) => setNewProperty({...newProperty, baths: parseInt(e.target.value)})}
                        className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none" 
                      />
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                   <div className="flex flex-col gap-4">
                      <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest flex items-center gap-2">
                        <ImageIcon size={14} /> Property Image
                      </label>
                      <div className="relative group">
                        <input 
                          type="file" 
                          accept="image/*"
                          onChange={(e) => e.target.files && handleFileUpload(e.target.files[0], 'image')}
                          className="absolute inset-0 opacity-0 cursor-pointer z-10"
                        />
                        <div className="h-24 bg-white/5 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center group-hover:bg-white/10 transition-colors">
                           {uploadProgress.image > 0 && uploadProgress.image < 100 ? (
                             <span className="text-xs font-bold">{Math.round(uploadProgress.image)}%</span>
                           ) : (
                             <>
                               <Upload size={20} className="text-white/20 mb-2" />
                               <span className="text-[10px] uppercase tracking-widest text-white/30">Drag or Click</span>
                             </>
                           )}
                        </div>
                      </div>
                      {newProperty.image && <p className="text-[8px] text-green-500 uppercase font-bold">✓ Image Ready</p>}
                   </div>

                   <div className="flex flex-col gap-4">
                      <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest flex items-center gap-2">
                        <Video size={14} /> Video Tour
                      </label>
                      <div className="relative group">
                        <input 
                          type="file" 
                          accept="video/*"
                          onChange={(e) => e.target.files && handleFileUpload(e.target.files[0], 'video')}
                          className="absolute inset-0 opacity-0 cursor-pointer z-10"
                        />
                        <div className="h-24 bg-white/5 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center group-hover:bg-white/10 transition-colors">
                            {uploadProgress.video > 0 && uploadProgress.video < 100 ? (
                             <span className="text-xs font-bold">{Math.round(uploadProgress.video)}%</span>
                           ) : (
                             <>
                               <Upload size={20} className="text-white/20 mb-2" />
                               <span className="text-[10px] uppercase tracking-widest text-white/30">Drag or Click</span>
                             </>
                           )}
                        </div>
                      </div>
                      {newProperty.videoUrl && <p className="text-[8px] text-green-500 uppercase font-bold">✓ Video Ready</p>}
                   </div>
                </div>

                <div className="pt-6">
                   <button 
                    disabled={loading || !newProperty.image}
                    type="submit"
                    className="w-full py-5 bg-editorial-accent text-white font-bold uppercase tracking-[0.4em] text-xs rounded-xl hover:shadow-2xl hover:shadow-editorial-accent/20 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                   >
                     {loading ? <Loader2 className="animate-spin" size={20} /> : 'Publish Listing'}
                   </button>
                </div>
             </form>
          </motion.div>
        </div>
      )}
    </>
  );
}
