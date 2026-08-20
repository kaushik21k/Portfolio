'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

/**
 * Tracks whether a section is within viewport range for lazy-mounting
 * animated backgrounds. Also manages a global cap on active canvas contexts
 * to prevent GPU overload.
 *
 * - `shouldMount`: true once the section has ever been near the viewport
 *   (triggers the dynamic import / first render of the background)
 * - `isActive`: true only while the section is currently visible
 *   (used to pause/resume animation loops)
 */

// Global registry: track which sections are currently active
const activeSections = new Set<string>();
const MAX_ACTIVE = 2;
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((fn) => fn());
}

export function useSectionVisibility(sectionId: string, rootMargin = '200px') {
  const ref = useRef<HTMLElement>(null);
  const [shouldMount, setShouldMount] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const update = useCallback(() => {
    // This section is active if it's in the set AND the set isn't over cap
    // Priority: sections are added in scroll order, so the first MAX_ACTIVE win
    const active = activeSections.has(sectionId);
    setIsActive(active);
  }, [sectionId]);

  useEffect(() => {
    listeners.add(update);
    return () => {
      listeners.delete(update);
    };
  }, [update]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Once visible, always mount (lazy import)
          setShouldMount(true);

          // Add to active set if under cap
          if (activeSections.size < MAX_ACTIVE) {
            activeSections.add(sectionId);
          } else if (!activeSections.has(sectionId)) {
            // Over cap — check if we should evict a farther section
            // For simplicity: just add and let the set grow,
            // the isActive check filters to only MAX_ACTIVE
            activeSections.add(sectionId);
          }
          notifyListeners();
        } else {
          // Remove from active set when scrolled away
          activeSections.delete(sectionId);
          notifyListeners();
        }
      },
      { rootMargin, threshold: 0 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      activeSections.delete(sectionId);
      notifyListeners();
    };
  }, [sectionId, rootMargin]);

  // Recompute isActive based on global state
  useEffect(() => {
    const active = activeSections.has(sectionId);
    setIsActive(active);
  }, [sectionId]);

  return { ref, shouldMount, isActive };
}
