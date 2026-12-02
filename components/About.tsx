'use client';

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { useSectionVisibility } from '@/hooks/useSectionVisibility';
import SectionBackground from '@/components/SectionBackground';

const Threads = dynamic(() => import('@/components/reactbits/Threads'), { ssr: false });
const BandCard = dynamic(() => import('@/components/BandCard'), { ssr: false });

const EDUCATION_STEPS = [
  {
    year: '2024 — NOW',
    label: 'Full-Stack & Applied AI Systems',
    note: 'Shipping interactive React/Next.js frontends, FastAPI backends, computer vision apps, and cloud deployments.',
    done: true,
    current: true,
  },
  {
    year: '2023',
    label: 'Software & Database Foundations',
    note: 'Mastering Python, SQL/PostgreSQL schema design, REST APIs, and workflow automation.',
    done: true,
  },
  {
    year: '2022',
    label: 'Core Languages & Algorithms',
    note: 'Data structures, problem-solving, and systems logic built on C, C++, and Java.',
    done: true,
  },
];

export default function About() {
  const { ref: inViewRef, inView } = useInView();
  const { ref: visRef, shouldMount, isActive } = useSectionVisibility('about');
  const [threadColor, setThreadColor] = useState<[number, number, number]>([0.839, 1.0, 0.243]);
  const [show3DPass, setShow3DPass] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  useEffect(() => {
    const syncColor = (mode: 'dark' | 'light') => {
      setThreadColor(mode === 'dark' ? [0.839, 1.0, 0.243] : [0.086, 0.094, 0.114]);
    };

    const isDark = document.documentElement.classList.contains('dark');
    syncColor(isDark ? 'dark' : 'light');

    const handleThemeChange = (e: Event) => {
      const detail = (e as CustomEvent).detail as 'dark' | 'light';
      syncColor(detail);
    };

    window.addEventListener('themechange', handleThemeChange);
    return () => window.removeEventListener('themechange', handleThemeChange);
  }, []);

  return (
    <section
      id="about"
      ref={visRef as React.RefObject<HTMLElement>}
      style={{ background: 'var(--bg)', position: 'relative', overflow: 'hidden' }}
    >
      <SectionBackground
        shouldMount={shouldMount}
        isActive={isActive}
        fallbackBg="linear-gradient(180deg, rgba(214,255,62,0.02), transparent)"
      >
        <Threads
          color={threadColor}
          amplitude={0.45}
          distance={0.35}
          enableMouseInteraction={false}
          style={{ opacity: 0.16 }}
        />
      </SectionBackground>

      <div
        ref={inViewRef as React.RefObject<HTMLDivElement>}
        className="section-wrapper"
        style={{ position: 'relative', zIndex: 1 }}
      >
        <div ref={containerRef} className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <span className={`studio-kicker reveal ${inView ? 'in-view' : ''}`}>
              01 // Profile &amp; Trajectory
            </span>
            <h2
              className={`reveal reveal-delay-1 ${inView ? 'in-view' : ''}`}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
                marginTop: '14px',
              }}
            >
              Engineering with Craft
            </h2>
          </div>

          <button
            onClick={() => setShow3DPass((v) => !v)}
            className={`reveal reveal-delay-2 ${inView ? 'in-view' : ''} font-mono text-xs px-4 py-2 rounded-full cursor-pointer transition-all`}
            style={{
              background: show3DPass ? 'var(--lime)' : 'var(--panel)',
              color: show3DPass ? 'var(--lime-ink)' : 'var(--ink)',
              border: `1px solid ${show3DPass ? 'var(--lime)' : 'var(--grid)'}`,
              fontWeight: 600,
            }}
          >
            {show3DPass ? '[ SHOW TIMELINE ]' : '[ INSPECT 3D ID PASS ]'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Studio Dossier Bio */}
          <motion.div
            style={{ y: parallaxY }}
            className={`lg:col-span-6 studio-card p-8 reveal reveal-delay-2 ${inView ? 'in-view' : ''}`}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--lime)] mb-4">
              Director&apos;s Brief
            </p>
            <p style={{ fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '18px', color: 'var(--body)' }}>
              I&apos;m a Computer Science Engineering student focused on building fast, reliable, and visually memorable software.
              I work across the stack with <strong style={{ color: 'var(--ink)' }}>React.js, Next.js, Python, and SQL</strong>.
            </p>
            <p style={{ fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '28px', color: 'var(--body)' }}>
              During my internship at <strong style={{ color: 'var(--ink)' }}>eSoft IT Solutions</strong>, I built responsive production applications
              and gained hands-on experience across the full software lifecycle—from schema modeling to deployment.
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {['Next.js', 'React.js', 'Python', 'FastAPI', 'PostgreSQL', 'Three.js'].map((tag) => (
                <span key={tag} className="chip chip-lime">
                  {tag}
                </span>
              ))}
            </div>

            <div
              className="p-4 rounded-xl flex items-center justify-between gap-4 flex-wrap"
              style={{
                background: 'var(--panel-2)',
                border: '1px solid var(--grid)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
              }}
            >
              <div>
                <span style={{ color: 'var(--ink)', fontWeight: 600 }}>Continuous Learning</span>
                <span style={{ color: 'var(--muted)', marginLeft: '8px' }}>— Open to Internships &amp; Collabs</span>
              </div>
              <span className="w-2 h-2 rounded-full bg-[var(--green)] animate-pulse" />
            </div>
          </motion.div>

          {/* Right: Timeline OR Interactive 3D Physics Lanyard Pass */}
          <div className={`lg:col-span-6 reveal reveal-delay-3 ${inView ? 'in-view' : ''}`}>
            {show3DPass ? (
              <div
                className="relative w-full h-[430px] rounded-2xl overflow-hidden"
                style={{
                  background: 'var(--panel)',
                  border: '1px solid var(--grid)',
                }}
              >
                <div className="absolute top-4 left-4 z-10 pointer-events-none">
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 font-mono text-[10px] tracking-[0.12em] text-[#D6FF3E]">
                    DRAG 3D LANYARD PASS
                  </span>
                </div>
                <BandCard />
              </div>
            ) : (
              <div className="studio-card p-8 relative">
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--muted)',
                    marginBottom: '24px',
                  }}
                >
                  Development Timeline
                </p>

                <div className="relative pl-6 space-y-7">
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: '6px',
                      top: '8px',
                      bottom: '8px',
                      width: '1px',
                      background: 'linear-gradient(180deg, var(--lime), var(--blue), transparent)',
                    }}
                  />

                  {EDUCATION_STEPS.map((step) => (
                    <div key={step.year} className="relative">
                      <div
                        style={{
                          position: 'absolute',
                          left: '-24px',
                          top: '5px',
                          width: '13px',
                          height: '13px',
                          borderRadius: '50%',
                          border: '2px solid',
                          borderColor: step.current ? 'var(--lime)' : 'var(--blue)',
                          background: step.current ? 'var(--lime)' : 'var(--panel)',
                          boxShadow: step.current ? '0 0 12px var(--lime)' : 'none',
                        }}
                      />
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.68rem',
                          letterSpacing: '0.1em',
                          color: step.current ? 'var(--lime)' : 'var(--muted)',
                          display: 'block',
                          marginBottom: '3px',
                        }}
                      >
                        {step.year}
                      </span>
                      <p
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontWeight: 700,
                          fontSize: '1.02rem',
                          color: 'var(--ink)',
                          marginBottom: '4px',
                        }}
                      >
                        {step.label}
                      </p>
                      <p style={{ fontSize: '0.86rem', color: 'var(--body)', lineHeight: 1.65 }}>
                        {step.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
