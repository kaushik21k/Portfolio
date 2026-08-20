'use client';

/**
 * DotGrid — vendored from reactbits.dev/backgrounds/dot-grid
 * Re-themed for the Engineering Notebook palette (cream bg, pink active).
 * Uses canvas for performance; dots respond to cursor proximity with a
 * spring-physics pull, then return smoothly.
 */

import { useEffect, useRef } from 'react';

interface DotGridProps {
  dotSize?: number;
  gap?: number;
  baseColor?: string;
  activeColor?: string;
  proximity?: number;
  shockStrength?: number;
  resistance?: number;
  returnDuration?: number;
  className?: string;
}

interface Dot {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
}

export default function DotGrid({
  dotSize = 3,
  gap = 42,
  baseColor = '#D8D4C4',
  activeColor = '#FF3E7F',
  proximity = 130,
  shockStrength = 3,
  resistance = 700,
  returnDuration = 1.2,
  className = '',
}: DotGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<Dot[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const stiffness = 1 / (resistance * returnDuration);

    function buildGrid() {
      if (!canvas) return;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      canvas.width = w * devicePixelRatio;
      canvas.height = h * devicePixelRatio;
      ctx!.scale(devicePixelRatio, devicePixelRatio);

      const dots: Dot[] = [];
      const cols = Math.ceil(w / gap) + 1;
      const rows = Math.ceil(h / gap) + 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = c * gap;
          const oy = r * gap;
          dots.push({ x: ox, y: oy, originX: ox, originY: oy, vx: 0, vy: 0 });
        }
      }
      dotsRef.current = dots;
    }

    function lerp(a: number, b: number, t: number) {
      return a + (b - a) * t;
    }

    function hexToRgb(hex: string) {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return { r, g, b };
    }

    const base = hexToRgb(baseColor);
    const active = hexToRgb(activeColor);

    function draw() {
      if (!canvas || !ctx) return;
      const w = canvas.width / devicePixelRatio;
      const h = canvas.height / devicePixelRatio;
      ctx.clearRect(0, 0, w, h);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      for (const dot of dotsRef.current) {
        const dx = mx - dot.x;
        const dy = my - dot.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const ratio = Math.max(0, 1 - dist / proximity);

        // Spring physics toward cursor when close
        if (dist < proximity) {
          const force = (proximity - dist) / proximity;
          dot.vx += (dx / dist) * force * shockStrength * 0.5;
          dot.vy += (dy / dist) * force * shockStrength * 0.5;
        }

        // Spring return to origin
        dot.vx += (dot.originX - dot.x) * stiffness * 60;
        dot.vy += (dot.originY - dot.y) * stiffness * 60;
        dot.vx *= 0.82;
        dot.vy *= 0.82;
        dot.x += dot.vx;
        dot.y += dot.vy;

        // Color interpolation
        const r = Math.round(lerp(base.r, active.r, ratio));
        const g = Math.round(lerp(base.g, active.g, ratio));
        const b = Math.round(lerp(base.b, active.b, ratio));
        const alpha = lerp(0.55, 1, ratio);

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, lerp(dotSize * 0.7, dotSize, ratio), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    buildGrid();

    const ro = new ResizeObserver(() => {
      buildGrid();
    });
    ro.observe(canvas);

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onMouseLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 };
    };

    canvas.addEventListener('mousemove', onMouseMove);
    canvas.parentElement?.addEventListener('mouseleave', onMouseLeave);

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.parentElement?.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [dotSize, gap, baseColor, activeColor, proximity, shockStrength, resistance, returnDuration]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block',
      }}
      aria-hidden="true"
    />
  );
}
