'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { playClickGlobal } from './KeyboardSounds';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [showWarning, setShowWarning] = useState(false);

  useEffect(() => {
    // Initial theme detection
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    setTheme(initialTheme);

    if (initialTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const handleToggleClick = () => {
    playClickGlobal();
    if (theme === 'dark') {
      // Show warning before going light!
      setShowWarning(true);
    } else {
      // Toggle to dark immediately
      setTheme('dark');
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      window.dispatchEvent(new CustomEvent('themechange', { detail: 'dark' }));
    }
  };

  const confirmGoLight = () => {
    playClickGlobal();
    setTheme('light');
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
    setShowWarning(false);
    window.dispatchEvent(new CustomEvent('themechange', { detail: 'light' }));
  };

  const cancelGoLight = () => {
    playClickGlobal();
    setShowWarning(false);
  };

  return (
    <>
      {/* Hidden button for RadialMenu integration to toggle sound */}
      <button
        id="audio-toggle-btn"
        onClick={() => {
          const stored = localStorage.getItem('keyboard-audio-enabled');
          const enabled = stored !== 'false';
          const next = !enabled;
          localStorage.setItem('keyboard-audio-enabled', String(next));
          import('./KeyboardSounds').then((m) => {
            m.isAudioEnabledGlobal = next;
          });
        }}
        style={{ display: 'none' }}
        aria-hidden="true"
      />

      {/* Toggle Button */}
      <button
        onClick={handleToggleClick}
        style={{
          background: 'none',
          border: '1.5px solid var(--grid)',
          borderRadius: '6px',
          padding: '6px 10px',
          cursor: 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--ink)',
          fontSize: '0.9rem',
          transition: 'all 0.2s',
        }}
        className="hover:border-blue hover:text-blue"
        title="Toggle Theme Mode"
      >
        {theme === 'light' ? '🌙' : '☀️'}
      </button>

      {/* Lumens Warning Modal */}
      <AnimatePresence>
        {showWarning && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 999999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(22, 24, 29, 0.4)',
              backdropFilter: 'blur(4px)',
            }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              style={{
                width: '100%',
                maxWidth: '420px',
                background: 'var(--panel)',
                border: '2px solid var(--ink)',
                borderRadius: '8px',
                padding: '24px',
                boxShadow: '0 20px 50px rgba(0,0,0,0.15)',
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">⚠️</span>
                <h3 style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--ink)',
                }}>
                  System Excess Light warning
                </h3>
              </div>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.85rem',
                color: 'var(--body)',
                lineHeight: 1.6,
                marginBottom: '24px',
              }}>
                Warning: Light mode emits a gazillion lumens of pure radiance! Are your eyes prepared for this level of sheer engineering brilliance?
              </p>
              <div className="flex justify-end gap-3">
                <button
                  onClick={cancelGoLight}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    color: 'var(--muted)',
                    background: 'none',
                    border: '1.5px solid var(--grid)',
                    borderRadius: '4px',
                    padding: '8px 16px',
                    cursor: 'pointer',
                  }}
                  className="hover:border-ink hover:text-ink transition-colors"
                >
                  [ CANCEL ]
                </button>
                <button
                  onClick={confirmGoLight}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    color: '#fff',
                    background: 'var(--pink)',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '9px 18px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                  className="hover:bg-pink-600 transition-colors shadow-sm"
                >
                  [ GO LIGHT ]
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
