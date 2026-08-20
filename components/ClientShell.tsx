'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import WelcomeScreen from './WelcomeScreen';
import SmoothScroll from './SmoothScroll';
import KeyboardSounds from './KeyboardSounds';
import RadialMenu from './RadialMenu';
import Dock from './reactbits/Dock';
import { Home, User, Cpu, Briefcase, BarChart2, Mail } from 'lucide-react';

export default function ClientShell({ children }: { children: React.ReactNode }) {
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    // Keep the preloader visible for 3.2 seconds total, then fade out
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 3200);

    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const dockItems = [
    { icon: <Home size={18} />, label: 'Home', onClick: () => scrollTo('hero') },
    { icon: <User size={18} />, label: 'About', onClick: () => scrollTo('about') },
    { icon: <Cpu size={18} />, label: 'Skills', onClick: () => scrollTo('skills') },
    { icon: <Briefcase size={18} />, label: 'Projects', onClick: () => scrollTo('projects') },
    { icon: <BarChart2 size={18} />, label: 'Stats', onClick: () => scrollTo('stats') },
    { icon: <Mail size={18} />, label: 'Contact', onClick: () => scrollTo('contact') },
  ];

  return (
    <>
      <KeyboardSounds />
      <RadialMenu />
      <AnimatePresence mode="wait">
        {showWelcome && <WelcomeScreen />}
      </AnimatePresence>
      <div 
        style={{ 
          opacity: showWelcome ? 0 : 1,
          transition: 'opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </div>

      {/* Dock navigation menu - visible on desktop */}
      {!showWelcome && (
        <div 
          className="hidden md:block"
          style={{
            position: 'fixed',
            bottom: '16px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 100,
          }}
        >
          <Dock items={dockItems} panelHeight={60} baseItemSize={44} magnification={60} />
        </div>
      )}
    </>
  );
}
