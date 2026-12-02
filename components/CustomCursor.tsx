'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredType, setHoveredType] = useState<'link' | 'card' | 'pill' | null>(null);
  const [clicked, setClicked] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  // Motion Values for position
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Springs for smooth elastic lag
  const springConfig = { damping: 30, stiffness: 220, mass: 0.6 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const hoverTargetRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    // Detect mobile touch devices
    const checkMobile = () => {
      setIsMobile('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    checkMobile();

    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      // Perform magnetic logic on target with [data-magnetic]
      if (hoverTargetRef.current) {
        const rect = hoverTargetRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Calculate distance from center of element to mouse
        const distX = e.clientX - centerX;
        const distY = e.clientY - centerY;

        // Apply translation offset to element (magnetic pull)
        const pullFactor = 0.25; // 25% pull
        hoverTargetRef.current.style.transform = `translate3d(${distX * pullFactor}px, ${distY * pullFactor}px, 0)`;
      }
    };

    const handleMouseLeaveWindow = () => {
      setIsVisible(false);
    };

    const handleMouseEnterWindow = () => {
      setIsVisible(true);
    };

    const handleMouseDown = () => {
      setClicked(true);
    };

    const handleMouseUp = () => {
      setClicked(false);
    };

    // Event Delegation for hover states
    const handleMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a, button, .card, .skill-pill, [data-hover-magnetic]');
      if (target) {
        setIsHovered(true);
        hoverTargetRef.current = target as HTMLElement;

        if (target.classList.contains('card')) {
          setHoveredType('card');
        } else if (target.classList.contains('skill-pill')) {
          setHoveredType('pill');
        } else {
          setHoveredType('link');
        }
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a, button, .card, .skill-pill, [data-hover-magnetic]');
      if (target) {
        setIsHovered(false);
        setHoveredType(null);
        if (hoverTargetRef.current) {
          // Reset style transformations on mouse out
          hoverTargetRef.current.style.transform = '';
          hoverTargetRef.current = null;
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, [isVisible, isMobile, mouseX, mouseY]);

  if (isMobile) return null;

  // Custom styling based on active hover element
  const getCursorVariants = () => {
    if (clicked) {
      return {
        width: 12,
        height: 12,
        backgroundColor: 'var(--pink)',
        border: 'none',
      };
    }
    if (isHovered) {
      if (hoveredType === 'card') {
        return {
          width: 52,
          height: 52,
          backgroundColor: 'rgba(47, 111, 237, 0.08)',
          border: '1.5px solid var(--blue)',
        };
      }
      if (hoveredType === 'pill') {
        return {
          width: 28,
          height: 28,
          backgroundColor: 'rgba(22, 199, 154, 0.12)',
          border: '1.5px solid var(--green)',
        };
      }
      // links/buttons
      return {
        width: 44,
        height: 44,
        backgroundColor: 'rgba(214, 255, 62, 0.12)',
        border: '1.5px solid var(--lime)',
      };
    }
    // Default circle
    return {
      width: 20,
      height: 20,
      backgroundColor: 'rgba(0, 0, 0, 0)',
      border: '1.5px solid var(--ink)',
    };
  };

  return (
    <>
      {/* Outer elastic cursor Ring */}
      <motion.div
        animate={getCursorVariants()}
        transition={{
          type: 'spring',
          damping: 24,
          stiffness: 280,
          mass: 0.5,
        }}
        style={{
          position: 'fixed',
          left: cursorX,
          top: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99999,
          mixBlendMode: 'normal',
          display: isVisible ? 'block' : 'none',
        }}
      />
      {/* Inner tiny tracking dot */}
      <motion.div
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          width: 4,
          height: 4,
          backgroundColor: 'var(--ink)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 100000,
          display: isVisible ? 'block' : 'none',
        }}
      />
    </>
  );
}
