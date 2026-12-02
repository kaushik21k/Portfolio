'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { playClickGlobal } from './KeyboardSounds';

function subscribeTheme(callback: () => void) {
  window.addEventListener('themechange', callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener('themechange', callback);
    window.removeEventListener('storage', callback);
  };
}

function getThemeSnapshot(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'dark';
  return localStorage.getItem('theme') === 'light' ? 'light' : 'dark';
}

function getServerSnapshot(): 'light' | 'dark' {
  return 'dark';
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerSnapshot);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleToggleClick = () => {
    playClickGlobal();
    const next = theme === 'dark' ? 'light' : 'dark';
    if (next === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', next);
    window.dispatchEvent(new CustomEvent('themechange', { detail: next }));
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

      <button
        onClick={handleToggleClick}
        style={{
          background: 'var(--panel)',
          border: '1px solid var(--grid)',
          borderRadius: '999px',
          padding: '6px 12px',
          cursor: 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          color: 'var(--ink)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          fontWeight: 600,
          letterSpacing: '0.06em',
          transition: 'border-color 0.2s, transform 0.2s',
        }}
        className="hover:border-[var(--lime)]"
        title={theme === 'dark' ? 'Switch to Notebook Light' : 'Switch to Cinema Studio Dark'}
        aria-label="Toggle studio theme"
      >
        <span
          style={{
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            background: theme === 'dark' ? 'var(--lime)' : 'var(--blue)',
            boxShadow: theme === 'dark' ? '0 0 8px var(--lime)' : 'none',
          }}
        />
        <span>{theme === 'dark' ? 'STUDIO' : 'PAPER'}</span>
      </button>
    </>
  );
}
