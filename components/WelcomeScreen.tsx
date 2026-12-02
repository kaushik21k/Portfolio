'use client';

import { motion } from 'framer-motion';
import { useEffect } from 'react';

export default function WelcomeScreen() {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.02,
        transition: {
          duration: 0.45,
          ease: [0.16, 1, 0.3, 1],
        },
      }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#07080B] text-[#F5F7FA] overflow-hidden p-6"
    >
      {/* Subtle studio grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Viewfinder HUD labels */}
      <div className="absolute inset-6 pointer-events-none border border-white/10 rounded-xl">
        <div className="absolute top-3 left-4 font-mono text-[10px] text-white/40 tracking-[0.2em]">
          SCENE 01 // PORTFOLIO.STUDIO
        </div>
        <div className="absolute top-3 right-4 font-mono text-[10px] text-[#D6FF3E] tracking-[0.2em] flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D6FF3E] animate-pulse" />
          24FPS · REC
        </div>
        <div className="absolute bottom-3 left-4 font-mono text-[10px] text-white/40 tracking-[0.2em]">
          KAUSHIK_K.DEV
        </div>
        <div className="absolute bottom-3 right-4 font-mono text-[10px] text-white/40 tracking-[0.2em]">
          REV 3.0 // CINEMA
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative text-center flex flex-col items-center gap-5 w-full max-w-[380px]"
      >
        {/* Aperture ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="w-14 h-14 rounded-full border border-white/15 border-t-[#D6FF3E] flex items-center justify-center"
        >
          <div className="w-6 h-6 rounded-full bg-[#D6FF3E]/15 border border-[#D6FF3E]/60" />
        </motion.div>

        <div className="space-y-1.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#D6FF3E]">
            Initializing Studio
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            KAUSHIK K
          </h1>
        </div>

        {/* Fast progress bar */}
        <div className="w-56 h-[2px] bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full bg-gradient-to-r from-[#D6FF3E] via-[#5B8FFF] to-[#FF4D8D]"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
