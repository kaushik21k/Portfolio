'use client';

import { useEffect, useState } from 'react';

// Setup key audio state globally to share with Nav or ContextMenu toggles
let playClickGlobal: () => void = () => {};
let playClackGlobal: () => void = () => {};
let isAudioEnabledGlobal = true;

export { playClickGlobal, playClackGlobal, isAudioEnabledGlobal };

export default function KeyboardSounds() {
  const [isEnabled, setIsEnabled] = useState(true);

  useEffect(() => {
    // Check local storage for preference
    const storedPref = localStorage.getItem('keyboard-audio-enabled');
    if (storedPref !== null) {
      const parsed = storedPref === 'true';
      setIsEnabled(parsed);
      isAudioEnabledGlobal = parsed;
    }
  }, []);

  const toggleAudio = () => {
    const newState = !isEnabled;
    setIsEnabled(newState);
    isAudioEnabledGlobal = newState;
    localStorage.setItem('keyboard-audio-enabled', String(newState));
  };

  useEffect(() => {
    let audioCtx: AudioContext | null = null;

    function getAudioContext() {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      return audioCtx;
    }

    // Synthesize Mechanical Key Press Click (Tick + Platen Snap)
    function playClick() {
      if (!isAudioEnabledGlobal) return;
      try {
        const ctx = getAudioContext();
        const now = ctx.currentTime;

        // 1. High frequency mechanical "tick" (metal leaf contact)
        const tickOsc = ctx.createOscillator();
        const tickGain = ctx.createGain();
        tickOsc.type = 'triangle';
        tickOsc.frequency.setValueAtTime(6000 + Math.random() * 2000, now);
        
        tickGain.gain.setValueAtTime(0.04 + Math.random() * 0.02, now);
        tickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.015);

        tickOsc.connect(tickGain);
        tickGain.connect(ctx.destination);
        tickOsc.start(now);
        tickOsc.stop(now + 0.02);

        // 2. Medium frequency "wood/plastic thud" (key bottoming out)
        const thudOsc = ctx.createOscillator();
        const thudGain = ctx.createGain();
        thudOsc.type = 'sine';
        
        // Randomize pitch slightly to simulate different keycaps/positions
        const pitch = 220 + Math.random() * 60;
        thudOsc.frequency.setValueAtTime(pitch, now);
        thudOsc.frequency.exponentialRampToValueAtTime(pitch * 0.7, now + 0.04);

        thudGain.gain.setValueAtTime(0.12 + Math.random() * 0.04, now);
        thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

        thudOsc.connect(thudGain);
        thudGain.connect(ctx.destination);
        thudOsc.start(now);
        thudOsc.stop(now + 0.05);
      } catch (err) {
        console.warn('Audio Synthesis error', err);
      }
    }

    // Synthesize Mechanical Key Release Clack (Keystroke return)
    function playClack() {
      if (!isAudioEnabledGlobal) return;
      try {
        const ctx = getAudioContext();
        const now = ctx.currentTime;

        // Release thud (slightly lower frequency resonance as key returns home)
        const returnOsc = ctx.createOscillator();
        const returnGain = ctx.createGain();
        returnOsc.type = 'sine';

        const pitch = 160 + Math.random() * 40;
        returnOsc.frequency.setValueAtTime(pitch, now);
        returnOsc.frequency.exponentialRampToValueAtTime(pitch * 0.8, now + 0.05);

        returnGain.gain.setValueAtTime(0.06 + Math.random() * 0.03, now);
        returnGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

        returnOsc.connect(returnGain);
        returnGain.connect(ctx.destination);
        returnOsc.start(now);
        returnOsc.stop(now + 0.06);
      } catch (err) {
        console.warn('Audio Synthesis error', err);
      }
    }

    // Assign globally
    playClickGlobal = playClick;
    playClackGlobal = playClack;

    // Set up global keyboard listeners
    const pressedKeys = new Set<string>();

    const handleKeyDown = (e: KeyboardEvent) => {
      // Exclude modifiers and repeat triggers
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if (!pressedKeys.has(e.key)) {
        pressedKeys.add(e.key);
        playClick();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (pressedKeys.has(e.key)) {
        pressedKeys.delete(e.key);
        playClack();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  return null;
}
