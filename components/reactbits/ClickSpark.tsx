'use client';

/**
 * ClickSpark — vendored from reactbits.dev/animations/click-spark
 * Renders SVG spark lines radiating from click point, then fades them out.
 * Wraps any children; sparks fire on every click anywhere within the wrapper.
 */

import { useRef, useState, useCallback } from 'react';

interface Spark {
  id: number;
  x: number;
  y: number;
}

interface ClickSparkProps {
  children: React.ReactNode;
  sparkColor?: string;
  sparkCount?: number;
  duration?: number; // ms
  sparkSize?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function ClickSpark({
  children,
  sparkColor = '#FF3E7F',
  sparkCount = 8,
  duration = 400,
  sparkSize = 18,
  className = '',
  style,
}: ClickSparkProps) {
  const [sparks, setSparks] = useState<Spark[]>([]);
  const idRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = ++idRef.current;
      setSparks((prev) => [...prev, { id, x, y }]);
      setTimeout(() => {
        setSparks((prev) => prev.filter((s) => s.id !== id));
      }, duration);
    },
    [duration]
  );

  return (
    <div
      ref={containerRef}
      onClick={handleClick}
      className={className}
      style={{ position: 'relative', display: 'inline-block', ...style }}
    >
      {children}
      {sparks.map((spark) => {
        const angles = Array.from({ length: sparkCount }, (_, i) =>
          (i * 360) / sparkCount
        );
        return (
          <svg
            key={spark.id}
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: spark.x - sparkSize,
              top: spark.y - sparkSize,
              width: sparkSize * 2,
              height: sparkSize * 2,
              pointerEvents: 'none',
              overflow: 'visible',
              zIndex: 9999,
            }}
          >
            {angles.map((angle) => {
              const rad = (angle * Math.PI) / 180;
              const x2 = Math.cos(rad) * sparkSize;
              const y2 = Math.sin(rad) * sparkSize;
              return (
                <line
                  key={angle}
                  x1={sparkSize}
                  y1={sparkSize}
                  x2={sparkSize + x2}
                  y2={sparkSize + y2}
                  stroke={sparkColor}
                  strokeWidth="2"
                  strokeLinecap="round"
                  style={{
                    animation: `sparkFade ${duration}ms ease-out forwards`,
                  }}
                />
              );
            })}
          </svg>
        );
      })}
      <style>{`
        @keyframes sparkFade {
          0%   { opacity: 1; stroke-dasharray: 0 ${sparkSize}; }
          50%  { opacity: 0.8; stroke-dasharray: ${sparkSize * 0.6} ${sparkSize}; }
          100% { opacity: 0; stroke-dasharray: ${sparkSize} 0; }
        }
      `}</style>
    </div>
  );
}
