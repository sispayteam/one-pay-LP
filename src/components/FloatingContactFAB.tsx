import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PhoneCall, X } from 'lucide-react';

interface FABProps {
  onOpenDemo: () => void;
}

export default function FloatingContactFAB({ onOpenDemo }: FABProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasDismissed, setHasDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show the FAB only after scrolling down 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (hasDismissed) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2"
        >
          {/* Quick Info Bubble */}
          <motion.button
            onClick={onOpenDemo}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2.5 px-4 sm:px-5 py-3.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold text-xs sm:text-sm shadow-xl shadow-indigo-500/10 dark:shadow-slate-900/40 hover:opacity-95 transition-all cursor-pointer group border border-slate-800 dark:border-slate-100"
          >
            <span className="p-1 rounded-full bg-indigo-600 dark:bg-indigo-50 text-white dark:text-indigo-600">
              <PhoneCall className="h-3.5 w-3.5 animate-pulse" />
            </span>
            <span>Book an App Tour</span>
          </motion.button>

          {/* Dismiss button */}
          <button
            onClick={() => setHasDismissed(true)}
            className="p-2.5 rounded-full bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 shadow-md cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-850"
            title="Dismiss shortcut"
            aria-label="Dismiss quick tour button"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
