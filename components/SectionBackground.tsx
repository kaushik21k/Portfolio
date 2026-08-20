'use client';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ReactNode } from 'react';

interface SectionBackgroundProps {
  /** Whether this section's background should currently be mounted (lazy) */
  shouldMount: boolean;
  /** Whether the section is currently visible (pause/resume) */
  isActive: boolean;
  /** Fallback gradient/color for reduced motion */
  fallbackBg?: string;
  /** The animated background component */
  children: ReactNode;
}

/**
 * Wraps an animated background in a properly-positioned absolute container.
 * Handles reduced-motion by rendering a static fallback instead of the
 * animated component.
 */
export default function SectionBackground({
  shouldMount,
  isActive,
  fallbackBg = 'transparent',
  children,
}: SectionBackgroundProps) {
  const prefersReduced = useReducedMotion();

  // Reduced motion: static fallback
  if (prefersReduced) {
    return (
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: -1,
          background: fallbackBg,
          pointerEvents: 'none',
        }}
      />
    );
  }

  // Not yet scrolled into range — render nothing
  if (!shouldMount) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        // Pause off-screen backgrounds by hiding (prevents render but keeps DOM)
        visibility: isActive ? 'visible' : 'hidden',
      }}
    >
      {children}
    </div>
  );
}
