'use client';

import { useState, useRef, useEffect } from 'react';

// Unified list of technologies from Kaushik's Skills.tsx, styled with brand colors
const techStack = [
  { name: 'TypeScript', icon: 'https://cdn.simpleicons.org/typescript/2f6fed', color: '#2F6FED' },
  { name: 'JavaScript', icon: 'https://cdn.simpleicons.org/javascript/ffd23f', color: '#FFD23F' },
  { name: 'Python', icon: 'https://cdn.simpleicons.org/python/16c79a', color: '#16C79A' },
  { name: 'Java', icon: 'https://cdn.simpleicons.org/openjdk/ff3e7f', color: '#FF3E7F' },
  { name: 'CSS3', icon: 'https://cdn.simpleicons.org/css/2f6fed', color: '#2F6FED' },
  { name: 'HTML5', icon: 'https://cdn.simpleicons.org/html5/2f6fed', color: '#2F6FED' },
  { name: 'React', icon: 'https://cdn.simpleicons.org/react/2f6fed', color: '#2F6FED' },
  { name: 'Next.js', icon: 'https://cdn.simpleicons.org/nextdotjs/16181d', color: '#16181D' },
  { name: 'Node.js', icon: 'https://cdn.simpleicons.org/nodedotjs/16c79a', color: '#16C79A' },
  { name: 'TensorFlow', icon: 'https://cdn.simpleicons.org/tensorflow/ff3e7f', color: '#FF3E7F' },
  { name: 'Tailwind CSS', icon: 'https://cdn.simpleicons.org/tailwindcss/2f6fed', color: '#2F6FED' },
  { name: 'FastAPI', icon: 'https://cdn.simpleicons.org/fastapi/ffd23f', color: '#FFD23F' },
  { name: 'Prisma', icon: 'https://cdn.simpleicons.org/prisma/16c79a', color: '#16C79A' },
  { name: 'Git', icon: 'https://cdn.simpleicons.org/git/16181d', color: '#16181D' },
  { name: 'GitHub', icon: 'https://cdn.simpleicons.org/github/16181d', color: '#16181D' },
  { name: 'Supabase', icon: 'https://cdn.simpleicons.org/supabase/16c79a', color: '#16C79A' },
  { name: 'Vercel', icon: 'https://cdn.simpleicons.org/vercel/16181d', color: '#16181D' },
  { name: 'Netlify', icon: 'https://cdn.simpleicons.org/netlify/2f6fed', color: '#2F6FED' },
  { name: 'Docker', icon: 'https://cdn.simpleicons.org/docker/2f6fed', color: '#2F6FED' },
  { name: 'Figma', icon: 'https://cdn.simpleicons.org/figma/ff3e7f', color: '#FF3E7F' },
  { name: 'VS Code', icon: 'https://cdn.simpleicons.org/visualstudiocode/2f6fed', color: '#2F6FED' },
  { name: 'SQL', icon: 'https://cdn.simpleicons.org/postgresql/16c79a', color: '#16C79A' },
];

export default function TechGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const rotX = useRef(0.25);
  const rotY = useRef(0);
  const velX = useRef(0);
  const velY = useRef(0.003);
  const isDragging = useRef(false);
  const lastMX = useRef(0);
  const lastMY = useRef(0);
  const dragVX = useRef(0);
  const dragVY = useRef(0);
  const rafId = useRef<number | null>(null);
  const itemEls = useRef<HTMLDivElement[]>([]);

  const RADIUS = 140; // Adapted size to fit within standard container
  const n = techStack.length;

  // Fibonacci sphere math positions
  const positions = useRef<{ x: number; y: number; z: number }[]>([]);
  useEffect(() => {
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    positions.current = Array.from({ length: n }, (_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r };
    });
  }, [n]);

  function project(pos: { x: number; y: number; z: number }, rx: number, ry: number) {
    const cosY = Math.cos(ry), sinY = Math.sin(ry);
    const x1 = pos.x * cosY - pos.z * sinY;
    const z1 = pos.x * sinY + pos.z * cosY;
    const cosX = Math.cos(rx), sinX = Math.sin(rx);
    const y2 = pos.y * cosX - z1 * sinX;
    const z2 = pos.y * sinX + z1 * cosX;
    return { x: x1, y: y2, z: z2 };
  }

  useEffect(() => {
    const els = itemEls.current;

    function render() {
      if (!isDragging.current) {
        rotY.current += velY.current;
        rotX.current += velX.current;
        velX.current *= 0.97;
        velY.current = velY.current * 0.99 + 0.003 * 0.01;
        if (rotX.current > 0.6) velX.current -= 0.0005;
        if (rotX.current < -0.1) velX.current += 0.0005;
      }

      const projected = positions.current.map((pos, i) => ({
        el: els[i],
        p: project(pos, rotX.current, rotY.current),
      }));

      projected
        .slice()
        .sort((a, b) => a.p.z - b.p.z)
        .forEach(({ el, p }, idx) => {
          if (!el) return;
          const x = p.x * RADIUS + 180 - 32;
          const y = p.y * RADIUS + 180 - 32;
          const depth = (p.z + 1) / 2;
          const opacity = 0.2 + depth * 0.8;
          const scale = 0.6 + depth * 0.5;
          el.style.cssText = `position:absolute;left:${x}px;top:${y}px;opacity:${opacity};transform:scale(${scale});z-index:${idx};width:64px;height:64px;`;
        });

      rafId.current = requestAnimationFrame(render);
    }

    rafId.current = requestAnimationFrame(render);
    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    lastMX.current = e.clientX;
    lastMY.current = e.clientY;
    dragVX.current = 0;
    dragVY.current = 0;
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      const dx = e.clientX - lastMX.current;
      const dy = e.clientY - lastMY.current;
      dragVX.current = dy * 0.004;
      dragVY.current = dx * 0.004;
      rotX.current += dragVX.current;
      rotY.current += dragVY.current;
      lastMX.current = e.clientX;
      lastMY.current = e.clientY;
    };
    const onMouseUp = () => {
      if (isDragging.current) {
        velX.current = dragVX.current;
        velY.current = dragVY.current || 0.003;
        isDragging.current = false;
      }
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  const onTouchStart = (e: React.TouchEvent) => {
    isDragging.current = true;
    lastMX.current = e.touches[0].clientX;
    lastMY.current = e.touches[0].clientY;
    dragVX.current = 0;
    dragVY.current = 0;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    const dx = e.touches[0].clientX - lastMX.current;
    const dy = e.touches[0].clientY - lastMY.current;
    dragVX.current = dy * 0.004;
    dragVY.current = dx * 0.004;
    rotX.current += dragVX.current;
    rotY.current += dragVY.current;
    lastMX.current = e.touches[0].clientX;
    lastMY.current = e.touches[0].clientY;
  };

  const onTouchEnd = () => {
    velX.current = dragVX.current;
    velY.current = dragVY.current || 0.003;
    isDragging.current = false;
  };

  return (
    <div className="flex flex-col items-center justify-center select-none w-full">
      {/* Decorative subtitle */}
      <div className="flex items-center justify-center gap-3 text-ink/30 mb-2">
        <div className="h-[1px] w-6 bg-gradient-to-r from-transparent to-ink/20" />
        <span className="text-[9px] uppercase tracking-[0.25em] font-mono">
          Interactive Schematic Map
        </span>
        <div className="h-[1px] w-6 bg-gradient-to-l from-transparent to-ink/20" />
      </div>

      {/* Sphere Container */}
      <div
        ref={containerRef}
        className="relative flex items-center justify-center w-full max-w-[360px] h-[360px] cursor-grab active:cursor-grabbing overflow-hidden"
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div
          ref={sceneRef}
          className="relative w-[360px] h-[360px]"
        >
          {techStack.map((tech, i) => (
            <div
              key={tech.name}
              ref={(el) => {
                if (el) itemEls.current[i] = el;
              }}
              style={{ position: 'absolute', width: 64, height: 64 }}
            >
              <div
                className="w-full h-full rounded-xl flex flex-col items-center justify-center gap-1 transition-all duration-200 bg-white/70 border border-[#16181D]/10 backdrop-blur-md hover:scale-105"
                style={{
                  boxShadow: `0 4px 15px -4px ${tech.color}44`,
                  transition: 'transform 0.25s, border-color 0.25s, box-shadow 0.25s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = tech.color;
                  e.currentTarget.style.boxShadow = `0 6px 20px -2px ${tech.color}77`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(22, 24, 29, 0.1)';
                  e.currentTarget.style.boxShadow = `0 4px 15px -4px ${tech.color}44`;
                }}
              >
                <img
                  src={tech.icon}
                  alt={tech.name}
                  loading="lazy"
                  className="w-7 h-7 object-contain"
                />
                <span
                  className="text-[8px] text-ink/60 font-mono tracking-wider text-center select-none uppercase font-semibold"
                >
                  {tech.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
