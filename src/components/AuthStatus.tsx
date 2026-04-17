import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LogIn, LogOut, User as UserIcon } from 'lucide-react';
import { auth, googleProvider, signInWithPopup, onAuthStateChanged, User } from '../lib/firebase';

export default function AuthStatus() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.signOut();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (loading) return null;

  return (
    <div className="flex items-center gap-4">
      <AnimatePresence mode="wait">
        {user ? (
          <motion.div 
            key="logged-in"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="flex items-center gap-4"
          >
            <div className="flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full backdrop-blur-md">
              <img 
                src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`} 
                alt="Profile" 
                className="w-6 h-6 rounded-full border border-white/10"
                referrerPolicy="no-referrer"
              />
              <span className="text-[10px] uppercase tracking-widest text-white/60 font-medium hidden sm:block">
                {user.displayName?.split(' ')[0]}
              </span>
            </div>
            <button 
              onClick={handleLogout}
              className="p-2 text-white/40 hover:text-editorial-accent transition-colors"
              title="Sign Out"
            >
              <LogOut size={18} />
            </button>
          </motion.div>
        ) : (
          <motion.button
            key="logged-out"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            onClick={handleLogin}
            className="flex items-center gap-2 px-6 py-2 bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest text-[10px] rounded-full hover:bg-white/10 transition-all"
          >
            Client Login <LogIn size={14} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
