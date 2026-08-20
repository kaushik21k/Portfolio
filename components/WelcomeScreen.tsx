'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

// Custom inline SVGs to match Lucide Code2, User, and Globe
const CodeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m18 16 4-4-4-4" />
    <path d="m6 8-4 4 4 4" />
    <path d="m14.5 4-5 16" />
  </svg>
);

const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const GlobeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  </svg>
);

export default function WelcomeScreen() {
  const icons = [CodeIcon, UserIcon, GlobeIcon];
  const [dots, setDots] = useState('');

  useEffect(() => {
    // Disable body scroll when welcome screen is visible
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
        scale: 0.98,
        transition: {
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        },
      }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#F7F5EF] overflow-hidden p-5"
      style={{}}
    >
      {/* Draft Grid Layout Overlay */}
      <div className="absolute inset-0 pointer-events-none border-[16px] border-[#16181D]/5 flex items-center justify-center">
        <div className="absolute top-4 left-4 font-mono text-[9px] text-[#16181D]/30 tracking-widest">
          SYS.PRELOAD // VER_1.0
        </div>
        <div className="absolute top-4 right-4 font-mono text-[9px] text-[#16181D]/30 tracking-widest">
          SYS.STATUS // OK
        </div>
        <div className="absolute bottom-4 left-4 font-mono text-[9px] text-[#16181D]/30 tracking-widest">
          KAUSHIK_K.DEV
        </div>
        <div className="absolute bottom-4 right-4 font-mono text-[9px] text-[#16181D]/30 tracking-widest">
          SCALE 1:1
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative text-center text-[#16181D] flex flex-col items-center gap-6 w-full max-w-[360px]"
      >
        {/* Animated Drawing/Blueprint Icons */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
          className="flex gap-4 items-center justify-center"
        >
          {icons.map((Icon, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: {
                  opacity: 0,
                  scale: 0.4,
                  rotate: -90,
                  y: 40,
                },
                visible: {
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                  y: 0,
                },
              }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                scale: 1.08,
              }}
              className="w-[48px] h-[48px] rounded-lg border border-[#16181D]/15 flex items-center justify-center bg-white/70 backdrop-blur-md shadow-[0_4px_12px_rgba(22,24,29,0.04)]"
            >
              <Icon />
            </motion.div>
          ))}
        </motion.div>

        {/* Text Reveal */}
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center justify-center gap-2 flex-wrap font-mono">
            <motion.span
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.6,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-[clamp(18px,4vw,24px)] font-bold tracking-tight text-[#16181D]"
            >
              INITIALIZING
            </motion.span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.8,
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-[clamp(20px,5vw,28px)] font-black tracking-tight leading-tight text-center font-display"
          >
            ENGINEERING NOTEBOOK
          </motion.h1>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{
            delay: 1.2,
            duration: 0.8,
          }}
          className="text-xs text-[#16181D]/60 tracking-wider font-mono"
        >
          Building Intelligent Web Solutions
        </motion.p>

        {/* Typewriter Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 1.4,
            duration: 0.4,
          }}
          className="px-4 py-1.5 rounded border border-[#16181D]/15 bg-white/60 backdrop-blur-md text-[10px] tracking-[0.2em] font-mono text-[#16181D]/70 shadow-sm"
        >
          <motion.span
            initial={{ width: '0ch' }}
            animate={{ width: '19ch' }}
            transition={{
              delay: 1.6,
              duration: 1.5,
              ease: 'easeInOut',
            }}
            className="inline-block overflow-hidden whitespace-nowrap"
          >
            github.com/kaushik21k
          </motion.span>
          <motion.span
            animate={{
              opacity: [1, 0, 1],
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
            }}
            className="ml-[1px]"
          >
            _
          </motion.span>
        </motion.div>

        {/* Loading drafting bar */}
        <div className="mt-6 w-[200px] bg-[#16181D]/10 h-[2px] overflow-hidden rounded-full relative">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{
              duration: 2.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full bg-[#16181D]"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
