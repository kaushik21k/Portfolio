'use client';

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { useSectionVisibility } from '@/hooks/useSectionVisibility';
import SectionBackground from '@/components/SectionBackground';

const Threads = dynamic(() => import('@/components/reactbits/Threads'), { ssr: false });

const EDUCATION_STEPS = [
  { year: '2024', label: 'Full-Stack Development', note: 'Building interactive React.js frontends, APIs, and handling deployment.', done: true, current: true },
  { year: '2023', label: 'Software Foundations', note: 'Mastering Python, database schemas, and scripting automation.', done: true },
  { year: '2022', label: 'Core Languages & Logic', note: 'Data structures, algorithms, and logic building using C/C++.', done: true },
];

export default function About() {
  const { ref: inViewRef, inView } = useInView();
  const { ref: visRef, shouldMount, isActive } = useSectionVisibility('about');
  const [threadColor, setThreadColor] = useState<[number, number, number]>([0.086, 0.094, 0.114]);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [-35, 35]);
  const x2 = useTransform(scrollYProgress, [0, 1], [35, -35]);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setThreadColor(isDark ? [0.968, 0.96, 0.937] : [0.086, 0.094, 0.114]);

    const handleThemeChange = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      setThreadColor(detail === 'dark' ? [0.968, 0.96, 0.937] : [0.086, 0.094, 0.114]);
    };

    window.addEventListener('themechange', handleThemeChange);
    return () => window.removeEventListener('themechange', handleThemeChange);
  }, []);

  return (
    <section
      id="about"
      ref={(node) => {
        (inViewRef as React.MutableRefObject<HTMLElement | null>).current = node;
        (visRef as React.MutableRefObject<HTMLElement | null>).current = node;
        (containerRef as React.MutableRefObject<HTMLDivElement | null>).current = node as HTMLDivElement;
      }}
      style={{ background: 'var(--panel)', position: 'relative', overflow: 'hidden' }}
    >
      <SectionBackground
        shouldMount={shouldMount}
        isActive={isActive}
        fallbackBg="linear-gradient(180deg, rgba(22,24,29,0.02), transparent)"
      >
        <Threads
          color={threadColor}
          amplitude={0.4}
          distance={0.3}
          enableMouseInteraction={false}
          style={{ opacity: 0.18 }}
        />
      </SectionBackground>

      <div className="section-wrapper" style={{ position: 'relative', zIndex: 1 }}>


        <h2
          className={`reveal reveal-delay-1 ${inView ? 'in-view' : ''}`}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.9rem, 4vw, 3rem)',
            marginBottom: '48px',
            marginTop: '8px',
          }}
        >
          Who I Am
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '56px',
            alignItems: 'start',
          }}
        >
          {/* Left: bio */}
          <div className={`reveal reveal-delay-2 ${inView ? 'in-view' : ''}`}>
            <motion.p style={{ fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '20px', color: 'var(--body)', x: x1 }}>
              I am a Computer Science Engineering student with a passion for software development.
              I have hands-on experience in building web applications using <strong style={{ color: 'var(--ink)' }}>React.js</strong>, Python, and SQL.
            </motion.p>
            <motion.p style={{ fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '28px', color: 'var(--body)', x: x2 }}>
              During my internship at eSoft IT Solutions, I developed responsive applications and gained practical experience in the full software development lifecycle.
              I enjoy solving complex problems and turning creative ideas into functional digital experiences.
            </motion.p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {['React.js', 'Python', 'Full-Stack', 'FastAPI', 'MySQL', 'C++'].map((tag) => (
                <span key={tag} className="chip chip-blue">{tag}</span>
              ))}
            </div>
          </div>

          {/* Right: Education timeline + BandCard */}
          <div className={`reveal reveal-delay-3 ${inView ? 'in-view' : ''}`} style={{ position: 'relative' }}>

            <p style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--muted)',
              marginBottom: '20px',
            }}>
              Development Timeline
            </p>

            <div style={{ position: 'relative' }}>
              <div style={{
                position: 'absolute',
                left: '10px',
                top: '4px',
                bottom: '4px',
                width: '0px',
              }} />

              {EDUCATION_STEPS.map((step, i) => (
                <div
                  key={step.year}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '20px',
                    marginBottom: i < EDUCATION_STEPS.length - 1 ? '24px' : 0,
                    paddingLeft: '4px',
                  }}
                >
                  <div style={{
                    width: '14px',
                    height: '14px',
                    borderRadius: '50%',
                    border: '2px solid',
                    borderColor: step.current ? 'var(--pink)' : step.done ? 'var(--green)' : 'var(--grid)',
                    background: step.current ? 'var(--pink)' : step.done ? 'var(--green)' : 'var(--bg)',
                    flexShrink: 0,
                    marginTop: '3px',
                    position: 'relative',
                    zIndex: 1,
                  }} />
                  <div>
                    <p style={{
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 600,
                      fontSize: '0.85rem',
                      color: step.current ? 'var(--pink)' : step.done ? 'var(--ink)' : 'var(--muted)',
                      marginBottom: '2px',
                    }}>
                      {step.label}
                    </p>
                    <p style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{step.note}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              marginTop: '28px',
              padding: '14px 18px',
              background: 'color-mix(in srgb, var(--yellow) 20%, transparent)',
              borderRadius: '6px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
            }}>
              <strong style={{ color: 'var(--ink)' }}>Continuous Learning</strong>
              <span style={{ color: 'var(--muted)', marginLeft: '8px' }}>— Open to Opportunities</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

