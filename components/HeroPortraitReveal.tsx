'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

type RevealMode = 'spotlight' | 'split' | 'scan';

interface HeroPortraitRevealProps {
  baseSrc?: string;
}

export default function HeroPortraitReveal({
  baseSrc = '/assets/kaushik.jpg',
}: HeroPortraitRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const alterCanvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<RevealMode>('spotlight');
  const [pointer, setPointer] = useState({ x: 52, y: 42, active: false });
  const [splitX, setSplitX] = useState(50);
  const [canvasReady, setCanvasReady] = useState(false);

  // Build real-time Cinema Studio cyber-schematic alter-ego from the portrait
  useEffect(() => {
    let cancelled = false;
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.src = baseSrc;

    img.onload = () => {
      if (cancelled || !alterCanvasRef.current) return;
      const canvas = alterCanvasRef.current;
      const w = 480;
      const h = 640;
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Cover-crop portrait into 3:4 frame
      const scale = Math.max(w / img.width, h / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = (w - dw) / 2;
      const dy = 0;

      ctx.drawImage(img, dx, dy, dw, dh);
      const srcData = ctx.getImageData(0, 0, w, h);
      const data = srcData.data;

      // Precompute luminance buffer for Sobel edge detection
      const lum = new Float32Array(w * h);
      for (let i = 0; i < w * h; i++) {
        const idx = i * 4;
        lum[i] = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
      }

      const out = ctx.createImageData(w, h);
      const o = out.data;

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          const idx = i * 4;
          const v = lum[i] / 255;

          let edge = 0;
          if (x > 0 && x < w - 1 && y > 0 && y < h - 1) {
            const gx =
              -lum[(y - 1) * w + (x - 1)] +
              lum[(y - 1) * w + (x + 1)] -
              2 * lum[y * w + (x - 1)] +
              2 * lum[y * w + (x + 1)] -
              lum[(y + 1) * w + (x - 1)] +
              lum[(y + 1) * w + (x + 1)];
            const gy =
              -lum[(y - 1) * w + (x - 1)] -
              2 * lum[(y - 1) * w + x] -
              lum[(y - 1) * w + (x + 1)] +
              lum[(y + 1) * w + (x - 1)] +
              2 * lum[(y + 1) * w + x] +
              lum[(y + 1) * w + (x + 1)];
            edge = Math.min(1, Math.sqrt(gx * gx + gy * gy) / 140);
          }

          // Deep obsidian shadow + cobalt midtones + acid-lime contour highlights
          const scanline = y % 4 === 0 ? 0.86 : 1.0;
          const nx = x / w;
          const ny = y / h;
          const limeMix = Math.max(0, Math.min(1, edge * 1.45 + (v > 0.72 ? (v - 0.72) * 1.6 : 0)));
          const blueMix = Math.max(0, Math.min(1, (1 - ny * 0.4) * v * 0.65 + (1 - nx) * edge * 0.6));

          const r = (10 + blueMix * 38 + limeMix * 204) * scanline;
          const g = (12 + blueMix * 88 + limeMix * 245) * scanline;
          const b = (18 + blueMix * 195 + limeMix * 52) * scanline;

          o[idx] = Math.min(255, r);
          o[idx + 1] = Math.min(255, g);
          o[idx + 2] = Math.min(255, b);
          o[idx + 3] = 255;
        }
      }

      ctx.putImageData(out, 0, 0);

      // Overlay subtle blueprint grid ticks
      ctx.strokeStyle = 'rgba(214, 255, 62, 0.12)';
      ctx.lineWidth = 1;
      for (let gx = 40; gx < w; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 40; gy < h; gy += 40) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      setCanvasReady(true);
    };

    return () => {
      cancelled = true;
    };
  }, [baseSrc]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setPointer({ x, y, active: true });
    if (mode === 'split') {
      setSplitX(x);
    }
  };

  const handlePointerLeave = () => {
    setPointer((prev) => ({ ...prev, active: false }));
  };

  const getRevealStyle = (): React.CSSProperties => {
    if (mode === 'split') {
      return {
        clipPath: `inset(0 ${100 - splitX}% 0 0)`,
        transition: pointer.active ? 'none' : 'clip-path 0.35s ease',
      };
    }
    if (mode === 'scan') {
      return {
        WebkitMaskImage:
          'linear-gradient(180deg, transparent 0%, #000 22%, #000 78%, transparent 100%)',
        maskImage:
          'linear-gradient(180deg, transparent 0%, #000 22%, #000 78%, transparent 100%)',
        animation: 'studioScanMask 4.5s ease-in-out infinite',
      };
    }
    const radius = pointer.active ? 150 : 108;
    const cx = pointer.active ? `${pointer.x}%` : '52%';
    const cy = pointer.active ? `${pointer.y}%` : '40%';
    const mask = `radial-gradient(circle ${radius}px at ${cx} ${cy}, #000 62%, transparent 100%)`;
    return {
      WebkitMaskImage: mask,
      maskImage: mask,
      transition: pointer.active ? 'none' : 'all 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
    };
  };

  return (
    <div className="relative flex flex-col gap-3">
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative aspect-[3/4] w-full max-w-[400px] mx-auto rounded-2xl overflow-hidden select-none cursor-crosshair"
        style={{
          background: 'var(--panel)',
          border: '1px solid var(--grid)',
          boxShadow: '0 30px 80px -28px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(214,255,62,0.1)',
        }}
      >
        {/* Base Layer: Real Portrait */}
        <Image
          src={baseSrc}
          alt="Kaushik K portrait"
          fill
          priority
          sizes="(max-width: 768px) 92vw, 400px"
          className="object-cover object-top"
          style={{ filter: 'contrast(1.04) saturate(0.9)' }}
          draggable={false}
        />

        {/* Atmospheric Studio Grade */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(7,8,11,0.12) 0%, transparent 35%, rgba(7,8,11,0.78) 100%)',
          }}
        />

        {/* Alter-Ego Layer: Procedural Sobel Edge + Acid-Lime Studio Canvas */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            ...getRevealStyle(),
            opacity: canvasReady ? 1 : 0,
          }}
        >
          <canvas
            ref={alterCanvasRef}
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Split Line Handle */}
        {mode === 'split' && (
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 pointer-events-none"
            style={{
              left: `${splitX}%`,
              width: '2px',
              background: 'var(--lime)',
              boxShadow: '0 0 18px var(--lime)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: 'var(--lime)',
                color: 'var(--lime-ink)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                fontWeight: 700,
              }}
            >
              ↔
            </div>
          </div>
        )}

        {/* Spotlight Lens Indicator */}
        {mode === 'spotlight' && pointer.active && (
          <motion.div
            aria-hidden="true"
            className="absolute pointer-events-none rounded-full"
            style={{
              left: `${pointer.x}%`,
              top: `${pointer.y}%`,
              width: '210px',
              height: '210px',
              transform: 'translate(-50%, -50%)',
              border: '1px solid rgba(214, 255, 62, 0.6)',
              boxShadow: '0 0 36px rgba(214, 255, 62, 0.18) inset',
            }}
          />
        )}

        {/* Viewfinder Corner Marks */}
        <span className="corner-mark tl" />
        <span className="corner-mark tr" />
        <span className="corner-mark bl" />
        <span className="corner-mark br" />

        {/* Top HUD */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
          <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 font-mono text-[10px] tracking-[0.14em] text-[#D6FF3E] flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D6FF3E] animate-pulse" />
            DUAL-STATE // {mode.toUpperCase()}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 font-mono text-[10px] text-white/75">
            X:{Math.round(pointer.x)} Y:{Math.round(pointer.y)}
          </span>
        </div>

        {/* Bottom Caption */}
        <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
          <div className="px-3.5 py-2.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D6FF3E]">
              {mode === 'spotlight'
                ? 'Move cursor to peel studio wireframe'
                : mode === 'split'
                ? 'Sweep cursor to compare layers'
                : 'Auto-scanning cinema pass'}
            </p>
            <p className="font-display text-sm font-semibold text-white">
              Kaushik K — Full-Stack &amp; AI
            </p>
          </div>
        </div>
      </div>

      {/* Mode Switcher Pills */}
      <div className="flex items-center justify-center gap-1.5">
        {(['spotlight', 'split', 'scan'] as RevealMode[]).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className="font-mono text-[11px] uppercase tracking-[0.1em] px-3.5 py-1.5 rounded-full transition-all cursor-pointer"
            style={{
              background: mode === m ? 'var(--lime)' : 'var(--panel)',
              color: mode === m ? 'var(--lime-ink)' : 'var(--muted)',
              border: `1px solid ${mode === m ? 'var(--lime)' : 'var(--grid)'}`,
              fontWeight: mode === m ? 700 : 500,
            }}
          >
            {m}
          </button>
        ))}
      </div>

      <style>{`
        @keyframes studioScanMask {
          0%, 100% { transform: translateY(-28%); opacity: 0.9; }
          50% { transform: translateY(28%); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
