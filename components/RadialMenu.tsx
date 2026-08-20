'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { isAudioEnabledGlobal, playClickGlobal } from './KeyboardSounds';

interface EmojiParticle {
  id: number;
  emoji: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  scale: number;
  opacity: number;
}

export default function RadialMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [particles, setParticles] = useState<EmojiParticle[]>([]);
  const nextParticleId = useRef(0);

  useEffect(() => {
    setAudioEnabled(isAudioEnabledGlobal);
  }, [isOpen]);

  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      playClickGlobal();
      setPosition({ x: e.clientX, y: e.clientY });
      setIsOpen(true);
    };

    const handleClose = () => {
      if (isOpen) setIsOpen(false);
    };

    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('click', handleClose);
    window.addEventListener('scroll', handleClose);

    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('click', handleClose);
      window.removeEventListener('scroll', handleClose);
    };
  }, [isOpen]);

  // Particle explosion animation loop
  useEffect(() => {
    if (particles.length === 0) return;

    let animFrame: number;

    const updateParticles = () => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + 0.3, // gravity
            rotation: p.rotation + p.vx,
            opacity: p.opacity - 0.02,
          }))
          .filter((p) => p.opacity > 0)
      );
      animFrame = requestAnimationFrame(updateParticles);
    };

    animFrame = requestAnimationFrame(updateParticles);
    return () => cancelAnimationFrame(animFrame);
  }, [particles]);

  const handleToggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const soundToggle = document.getElementById('audio-toggle-btn');
    if (soundToggle) {
      soundToggle.click();
    }
    setAudioEnabled(!audioEnabled);
    setIsOpen(false);
  };

  const handleScrollToTop = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsOpen(false);
  };

  const handleRestartLoader = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.location.reload();
  };

  const spawnParticles = (emoji: string) => {
    playClickGlobal();
    const count = 12;
    const newParticles: EmojiParticle[] = [];

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
      const speed = 4 + Math.random() * 6;
      newParticles.push({
        id: nextParticleId.current++,
        emoji,
        x: position.x,
        y: position.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2, // burst upward
        rotation: Math.random() * 360,
        scale: 0.6 + Math.random() * 0.8,
        opacity: 1.0,
      });
    }

    setParticles((prev) => [...prev, ...newParticles]);
  };

  const reactions = ['🛠️', '💻', '🧠', '⚡'];

  // Menu option positions
  const MENU_RADIUS = 76;
  const items = [
    { label: audioEnabled ? 'MUTE SOUNDS' : 'UNMUTE SOUNDS', icon: audioEnabled ? '🔊' : '🔇', onClick: handleToggleSound, angle: -90 },
    { label: 'TOP', icon: '⬆️', onClick: handleScrollToTop, angle: 30 },
    { label: 'RELOAD', icon: '🔄', onClick: handleRestartLoader, angle: 150 },
  ];

  return (
    <>
      {/* Particle Explosion Layer */}
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: 'fixed',
            left: p.x,
            top: p.y,
            transform: `translate(-50%, -50%) scale(${p.scale}) rotate(${p.rotation}deg)`,
            opacity: p.opacity,
            fontSize: '1.5rem',
            pointerEvents: 'none',
            zIndex: 999999,
          }}
        >
          {p.emoji}
        </div>
      ))}

      {/* Radial Menu Container */}
      <AnimatePresence>
        {isOpen && (
          <div
            style={{
              position: 'fixed',
              left: position.x,
              top: position.y,
              zIndex: 99999,
              pointerEvents: 'none',
            }}
          >
            {/* Background Backdrop Blur */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-[#16181D]/15 bg-white/70 backdrop-blur-md shadow-[0_12px_40px_rgba(22,24,29,0.12)] flex items-center justify-center pointer-events-auto"
              style={{
                width: 96,
                height: 96,
              }}
            >
              {/* Central Reaction Panel */}
              <div className="flex flex-wrap items-center justify-center gap-1 w-full p-2">
                {reactions.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={(e) => {
                      e.stopPropagation();
                      spawnParticles(emoji);
                    }}
                    className="text-sm cursor-pointer hover:scale-125 transition-transform duration-100 p-0.5"
                    title={`React ${emoji}`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Satellite Action Nodes */}
            {items.map((item, idx) => {
              const rad = (item.angle * Math.PI) / 180;
              const x = Math.cos(rad) * MENU_RADIUS;
              const y = Math.sin(rad) * MENU_RADIUS;

              return (
                <motion.div
                  key={idx}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                  animate={{ x, y, scale: 1, opacity: 1 }}
                  exit={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                  transition={{
                    type: 'spring',
                    damping: 18,
                    stiffness: 240,
                    delay: idx * 0.04,
                  }}
                  style={{
                    position: 'absolute',
                  }}
                  className="pointer-events-auto"
                >
                  <button
                    onClick={item.onClick}
                    className="absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-[#16181D]/12 bg-white/90 backdrop-blur-md shadow-md flex items-center justify-center hover:bg-neutral-50 hover:scale-105 active:scale-95 transition-all group cursor-pointer"
                    title={item.label}
                  >
                    <span className="text-base group-hover:scale-110 transition-transform">{item.icon}</span>
                    {/* Tooltip Label */}
                    <span className="absolute bottom-[48px] left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#16181D] text-[#F7F5EF] text-[8px] font-mono font-bold tracking-wider px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-sm uppercase">
                      {item.label}
                    </span>
                  </button>
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
