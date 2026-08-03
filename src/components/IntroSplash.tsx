import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Utensils, MapPin, CheckCircle2, ChevronDown, Sparkles } from 'lucide-react';
import { Logo } from './Logo';

interface IntroSplashProps {
  onComplete: () => void;
}

export const IntroSplash: React.FC<IntroSplashProps> = ({ onComplete }) => {
  const [flickerComplete, setFlickerComplete] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Stage 1: Neon flicker sequence runs from 0s to 0.8s
    const flickerTimer = setTimeout(() => {
      setFlickerComplete(true);
    }, 850);

    // Stage 2: Display full glow for 1.5s (0.85s + 1.5s = 2.35s), then start slide-up exit
    const exitTimer = setTimeout(() => {
      setIsDismissed(true);
    }, 2350);

    // Stage 3: Complete transition callback after slide-up finishes
    const finishTimer = setTimeout(() => {
      onComplete();
    }, 2950);

    return () => {
      clearTimeout(flickerTimer);
      clearTimeout(exitTimer);
      clearTimeout(finishTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setIsDismissed(true);
    setTimeout(() => {
      onComplete();
    }, 500);
  };

  return (
    <AnimatePresence>
      {!isDismissed && (
        <motion.div
          id="intro-splash-screen"
          initial={{ y: 0, opacity: 1 }}
          animate={isDismissed ? { y: '-100%', opacity: 0 } : { y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#18191B] select-none overflow-hidden"
        >
          {/* Subtle ambient red/amber glow backdrop */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#E50914]/20 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(#2A2D32_1px,transparent_1px)] [background-size:20px_20px] opacity-40 pointer-events-none" />

          {/* Top skip button */}
          <button
            onClick={handleSkip}
            className="absolute top-6 right-6 z-20 px-4 py-2 bg-gray-900/80 backdrop-blur-md border border-gray-700 text-xs font-bold tracking-wider text-gray-300 rounded-full shadow-lg hover:bg-gray-800 hover:text-white transition-all cursor-pointer flex items-center gap-1.5"
            id="skip-intro-btn"
            aria-label="Skip intro animation"
          >
            <span>SKIP INTRO</span>
            <ChevronDown className="w-4 h-4 transform -rotate-90 text-[#FFB300]" />
          </button>

          {/* Exterior Storefront Signboard Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{
              opacity: [0, 1, 0.2, 1, 0.4, 1],
              scale: [0.95, 1.02, 0.98, 1.01, 0.99, 1],
            }}
            transition={{
              duration: 0.8,
              times: [0, 0.2, 0.4, 0.6, 0.8, 1],
              ease: 'easeInOut',
            }}
            className="relative z-10 w-[92%] max-w-2xl bg-[#212529] border-4 border-gray-800 rounded-3xl p-6 sm:p-10 text-center shadow-[0_25px_60px_rgba(0,0,0,0.6),0_0_40px_rgba(229,9,20,0.25)] flex flex-col items-center justify-center overflow-hidden"
            id="signboard-panel"
          >
            {/* Signboard Mounting Screws */}
            <div className="absolute top-3 left-3 w-3 h-3 rounded-full bg-gray-700 border border-gray-600 shadow-inner" />
            <div className="absolute top-3 right-3 w-3 h-3 rounded-full bg-gray-700 border border-gray-600 shadow-inner" />
            <div className="absolute bottom-3 left-3 w-3 h-3 rounded-full bg-gray-700 border border-gray-600 shadow-inner" />
            <div className="absolute bottom-3 right-3 w-3 h-3 rounded-full bg-gray-700 border border-gray-600 shadow-inner" />

            {/* Inner Sign Frame */}
            <div className="w-full border-2 border-dashed border-gray-700/80 rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center bg-[#1A1D20]/90">
              
              {/* Top Utensils Icon with Neon Glow */}
              <motion.div
                animate={
                  flickerComplete
                    ? { opacity: 1, scale: 1 }
                    : { opacity: [0, 1, 0.1, 1, 0.3, 1] }
                }
                transition={{ duration: 0.8 }}
                className="mb-4 p-3.5 rounded-2xl bg-gray-800/80 border border-amber-400/30 shadow-[0_0_20px_rgba(255,179,0,0.3)]"
              >
                <Utensils className="w-10 h-10 sm:w-14 sm:h-14 text-[#FFB300] drop-shadow-[0_0_12px_rgba(255,179,0,0.8)]" />
              </motion.div>

              {/* Central Reusable Logo with Neon Rapid Flicker */}
              <motion.div
                animate={{
                  opacity: [0, 1, 0.2, 1, 0.4, 1],
                  filter: [
                    'drop-shadow(0 0 0px rgba(229,9,20,0))',
                    'drop-shadow(0 0 20px rgba(229,9,20,0.9))',
                    'drop-shadow(0 0 2px rgba(229,9,20,0.2))',
                    'drop-shadow(0 0 25px rgba(229,9,20,0.95))',
                    'drop-shadow(0 0 5px rgba(229,9,20,0.3))',
                    'drop-shadow(0 0 35px rgba(229,9,20,1))',
                  ],
                }}
                transition={{
                  duration: 0.8,
                  times: [0, 0.2, 0.4, 0.6, 0.8, 1],
                  ease: 'easeInOut',
                }}
                className="mb-3"
              >
                <Logo size="xl" pitTextColor="text-white" />
              </motion.div>

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: flickerComplete ? 1 : 0.5 }}
                className="font-display text-lg sm:text-2xl tracking-widest uppercase text-amber-400 font-bold drop-shadow-sm mt-1"
              >
                CRISPY • JUICY • 100% HALAL
              </motion.p>

              {/* Location & Halal Certification Badge */}
              <AnimatePresence>
                {flickerComplete && (
                  <motion.div
                    initial={{ scale: 0.85, opacity: 0, y: 12 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 22 }}
                    className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 bg-gray-900 border border-gray-700 rounded-full shadow-lg text-xs sm:text-sm font-bold text-gray-200"
                    id="signboard-badge"
                  >
                    <span className="flex items-center gap-1.5 text-[#E50914]">
                      <MapPin className="w-4 h-4 text-[#E50914]" />
                      <span>52 CARRIER DR, ETOBICOKE</span>
                    </span>
                    <span className="text-gray-600">•</span>
                    <span className="flex items-center gap-1.5 text-emerald-400">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>100% HALAL CERTIFIED</span>
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </motion.div>

          {/* Bottom loading indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: flickerComplete ? 1 : 0.6 }}
            className="mt-6 text-center text-xs text-gray-400 font-bold tracking-widest uppercase flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FFB300] animate-spin" />
            <span>ENTERING ETOBICOKE'S FAVORITE SMASH JOINT...</span>
          </motion.div>

        </motion.div>
      )}
    </AnimatePresence>
  );
};
