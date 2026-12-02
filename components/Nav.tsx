'use client';

import { useState } from 'react';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { motion, AnimatePresence } from 'framer-motion';

import ClickSpark from '@/components/reactbits/ClickSpark';
import ThemeToggle from '@/components/ThemeToggle';

const NAV_ITEMS = [
  { id: 'hero',     label: 'Studio',   target: 'hero',     hasDropdown: false },
  { id: 'about',    label: 'About',    target: 'about',    hasDropdown: false },
  { id: 'skills',   label: 'Stack',    target: 'skills',   hasDropdown: true,  items: [{ label: 'BOM List', value: 'list', type: 'skills' }, { label: '3D Schematic', value: 'sphere', type: 'skills' }] },
  { id: 'projects', label: 'Work',     target: 'projects', hasDropdown: true,  items: [{ label: 'Featured Builds', value: 'projects', type: 'projects' }, { label: 'Certificates', value: 'certificates', type: 'projects' }] },
  { id: 'stats',    label: 'Telemetry',target: 'stats',    hasDropdown: false },
  { id: 'contact',  label: 'Contact',  target: 'contact',  hasDropdown: false },
];

export default function Nav() {
  const { progress, activeSection } = useScrollProgress();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      {/* Progress bar */}
      <div
        className="nav-progress"
        style={{ width: `${progress * 100}%` }}
        aria-hidden="true"
      />

      {/* Floating Studio Top Bar */}
      <header
        style={{
          position: 'fixed',
          top: '14px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(1180px, calc(100% - 24px))',
          zIndex: 60,
        }}
      >
        <nav
          aria-label="Primary navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 18px',
            borderRadius: '999px',
            background: 'var(--glass)',
            border: '1px solid var(--grid)',
            backdropFilter: 'blur(18px)',
            boxShadow: '0 16px 40px -20px rgba(0,0,0,0.45)',
          }}
        >
          {/* Wordmark */}
          <button
            onClick={() => scrollTo('hero')}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.88rem',
              fontWeight: 700,
              color: 'var(--ink)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              letterSpacing: '0.06em',
              padding: '4px 8px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
            aria-label="Back to top"
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'var(--lime)',
                boxShadow: '0 0 10px var(--lime)',
              }}
            />
            <span>KAUSHIK.DEV</span>
          </button>

          {/* Desktop Nav Links */}
          <ul
            className="hidden md:flex"
            style={{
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
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      fontWeight: isActive ? 700 : 500,
                      color: isActive ? 'var(--lime)' : (isOpen ? 'var(--ink)' : 'var(--body)'),
                      background: isActive ? 'color-mix(in srgb, var(--lime) 10%, transparent)' : 'transparent',
                      border: isActive ? '1px solid color-mix(in srgb, var(--lime) 30%, transparent)' : '1px solid transparent',
                      cursor: 'pointer',
                      padding: '7px 13px',
                      borderRadius: '999px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                      transition: 'color 0.2s, background 0.2s, border-color 0.2s',
                    }}
                  >
                    {item.label}
                    {item.hasDropdown && (
                      <svg
                        width="9"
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
                        transition={{ duration: 0.16, ease: 'easeOut' }}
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
                            borderRadius: '14px',
                            padding: '8px',
                            boxShadow: '0 20px 44px -16px rgba(0,0,0,0.45)',
                            minWidth: '190px',
                          }}
                        >
                          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '2px' }}>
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
                                    borderRadius: '8px',
                                    fontSize: '0.75rem',
                                    fontFamily: 'var(--font-mono)',
                                    color: 'var(--body)',
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    transition: 'all 0.18s',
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

          {/* Right Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ThemeToggle />
            <div className="hidden sm:block">
              <ClickSpark sparkColor="#D6FF3E" sparkCount={7} duration={450}>
                <a
                  href="#contact"
                  className="btn-lime"
                  style={{ padding: '7px 16px', fontSize: '0.72rem' }}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('contact');
                  }}
                >
                  Hire Me
                </a>
              </ClickSpark>
            </div>
            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              style={{
                background: 'var(--panel)',
                border: '1px solid var(--grid)',
                borderRadius: '999px',
                padding: '6px 10px',
                color: 'var(--ink)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                cursor: 'pointer',
              }}
            >
              {mobileOpen ? 'CLOSE' : 'MENU'}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="md:hidden mt-2 rounded-2xl p-3"
              style={{
                background: 'var(--panel)',
                border: '1px solid var(--grid)',
                boxShadow: '0 20px 44px -16px rgba(0,0,0,0.45)',
              }}
            >
              <div className="grid grid-cols-2 gap-1.5">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.target)}
                    style={{
                      textAlign: 'left',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      color: activeSection === item.target ? 'var(--lime)' : 'var(--ink)',
                      background: activeSection === item.target ? 'color-mix(in srgb, var(--lime) 10%, transparent)' : 'var(--panel-2)',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
