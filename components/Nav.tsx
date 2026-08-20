'use client';

import { useState } from 'react';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { motion, AnimatePresence } from 'framer-motion';

import ClickSpark from '@/components/reactbits/ClickSpark';
import ThemeToggle from '@/components/ThemeToggle';

const NAV_ITEMS = [
  { id: 'hero',     label: 'Home',      target: 'hero',     hasDropdown: false },
  { id: 'about',    label: 'About',     target: 'about',    hasDropdown: false },
  { id: 'skills',   label: 'Skills',    target: 'skills',   hasDropdown: true,  items: [{ label: 'BOM List', value: 'list', type: 'skills' }, { label: '3D Schematic', value: 'sphere', type: 'skills' }] },
  { id: 'projects', label: 'Projects',  target: 'projects', hasDropdown: true,  items: [{ label: 'Showcase', value: 'projects', type: 'projects' }, { label: 'Certificates', value: 'certificates', type: 'projects' }] },
  { id: 'stats',    label: 'Stats',     target: 'stats',    hasDropdown: false },
  { id: 'contact',  label: 'Contact',   target: 'contact',  hasDropdown: false },
];

export default function Nav() {
  const { progress, activeSection } = useScrollProgress();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Progress bar */}
      <div
        className="nav-progress"
        style={{ width: `${progress * 100}%` }}
        aria-hidden="true"
      />

      {/* Sticky nav */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 28px',
          background: 'color-mix(in srgb, var(--bg) 88%, transparent)',
          backdropFilter: 'blur(12px)',
        }}
      >
        {/* Logo / wordmark */}
        <button
          onClick={() => scrollTo('hero')}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem',
            fontWeight: 700,
            color: 'var(--ink)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            letterSpacing: '0.06em',
            padding: 0,
          }}
          aria-label="Back to top"
        >
          KK<span style={{ color: 'var(--pink)' }}>.</span>
        </button>

        {/* Nav links */}
        <ul
          style={{
            display: 'flex',
            gap: '4px',
            listStyle: 'none',
            alignItems: 'center',
          }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.target;
            const isOpen = activeDropdown === item.id;
            return (
              <li
                key={item.id}
                onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.id)}
                onMouseLeave={() => setActiveDropdown(null)}
                style={{ position: 'relative' }}
              >
                <button
                  onClick={() => scrollTo(item.target)}
                  style={{
                    fontFamily: 'var(--font-display), sans-serif',
                    fontSize: '0.86rem',
                    fontWeight: isActive ? 600 : 400,
                    color: isActive ? 'var(--blue)' : (isOpen ? 'var(--ink)' : 'var(--body)'),
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '8px 14px',
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    transition: 'color 0.2s, background 0.2s',
                  }}
                  className="hover:bg-[var(--panel)]/40"
                >
                  {item.label}
                  {item.hasDropdown && (
                    <svg
                      width="10"
                      height="6"
                      viewBox="0 0 10 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                      }}
                    >
                      <polyline points="1 1 5 5 9 1" />
                    </svg>
                  )}
                </button>

                <AnimatePresence>
                  {isOpen && item.items && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.15, ease: 'easeOut' }}
                      style={{
                        position: 'absolute',
                        top: '100%',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        paddingTop: '10px',
                        zIndex: 100,
                      }}
                    >
                      <div
                        style={{
                          background: 'var(--panel)',
                          border: '1px solid var(--grid)',
                          borderRadius: '12px',
                          padding: '14px',
                          boxShadow: '0 16px 36px -12px rgba(0,0,0,0.15)',
                          minWidth: '220px',
                          backdropFilter: 'blur(20px)',
                        }}
                      >
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          {(item.items as { label: string; value: string; type: string }[]).map((sub, idx) => (
                            <li key={idx}>
                              <button
                                onClick={() => {
                                  scrollTo(item.target);
                                  if (sub.type === 'skills') {
                                    window.dispatchEvent(new CustomEvent('set-skills-view', { detail: sub.value }));
                                  } else if (sub.type === 'projects') {
                                    window.dispatchEvent(new CustomEvent('set-project-tab', { detail: sub.value }));
                                  }
                                  setActiveDropdown(null);
                                }}
                                style={{
                                  width: '100%',
                                  textAlign: 'left',
                                  padding: '8px 12px',
                                  borderRadius: '6px',
                                  fontSize: '0.78rem',
                                  fontFamily: 'var(--font-mono)',
                                  color: 'var(--body)',
                                  background: 'none',
                                  border: 'none',
                                  cursor: 'pointer',
                                  transition: 'all 0.2s',
                                }}
                                className="hover-nav-dropdown-item"
                              >
                                {sub.label}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        {/* CTA and Theme Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <ThemeToggle />
          <ClickSpark sparkColor="#FF3E7F" sparkCount={7} duration={450}>
            <a
              href="#contact"
              className="btn-primary"
              style={{ padding: '7px 16px', fontSize: '0.75rem' }}
              onClick={(e) => {
                e.preventDefault();
                scrollTo('contact');
              }}
            >
              Hire Me
            </a>
          </ClickSpark>
        </div>
      </nav>


    </>
  );
}
