'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useInView } from '@/hooks/useInView';
import { useSectionVisibility } from '@/hooks/useSectionVisibility';
import SectionBackground from '@/components/SectionBackground';

const TechGrid = dynamic(() => import('@/components/TechGrid'), { ssr: false });
const Strands = dynamic(() => import('@/components/reactbits/Strands'), { ssr: false });

const SKILLS = {
  Languages: [
    { name: 'C / C++', dot: 'blue' },
    { name: 'JAVA', dot: 'pink' },
    { name: 'JavaScript', dot: 'yellow' },
    { name: 'Python', dot: 'lime' },
    { name: 'SQL', dot: 'green' },
    { name: 'PHP', dot: 'blue' },
  ],
  Frameworks: [
    { name: 'React.js', dot: 'blue' },
    { name: 'Next.js', dot: 'lime' },
    { name: 'React Native', dot: 'pink' },
    { name: 'FastAPI', dot: 'yellow' },
    { name: 'Flask', dot: 'green' },
    { name: 'TensorFlow', dot: 'pink' },
    { name: 'Tailwind CSS', dot: 'blue' },
  ],
  Tools: [
    { name: 'Git / GitHub', dot: 'ink' },
    { name: 'Supabase', dot: 'green' },
    { name: 'Firebase', dot: 'yellow' },
    { name: 'MySQL', dot: 'blue' },
    { name: 'PostgreSQL', dot: 'blue' },
    { name: 'Docker', dot: 'lime' },
  ],
};

const DOT_COLORS: Record<string, string> = {
  lime: 'var(--lime)',
  blue: 'var(--blue)',
  pink: 'var(--pink)',
  yellow: 'var(--yellow)',
  green: 'var(--green)',
  ink: 'var(--ink)',
};

export default function Skills() {
  const [viewMode, setViewMode] = useState<'list' | 'sphere'>('list');
  const { ref: inViewRef, inView } = useInView();
  const { ref: visRef, shouldMount, isActive } = useSectionVisibility('skills');

  useEffect(() => {
    const handler = (e: Event) => {
      const mode = (e as CustomEvent).detail as 'list' | 'sphere';
      setViewMode(mode);
    };
    window.addEventListener('set-skills-view', handler);
    return () => window.removeEventListener('set-skills-view', handler);
  }, []);

  return (
    <section
      id="skills"
      ref={visRef as React.RefObject<HTMLElement>}
      style={{ background: 'var(--panel)', position: 'relative', overflow: 'hidden' }}
    >
      <SectionBackground
        shouldMount={shouldMount}
        isActive={isActive}
        fallbackBg="transparent"
      >
        <Strands
          colors={['#D6FF3E', '#5B8FFF', '#2EE5B6', '#FF4D8D']}
          count={5}
          speed={0.28}
          amplitude={2.0}
          waviness={0.8}
          thickness={0.75}
          glow={2.4}
          taper={0.3}
          spread={2.0}
          intensity={0.75}
          opacity={0.35}
          scale={1.2}
        />
      </SectionBackground>

      <div
        ref={inViewRef as React.RefObject<HTMLDivElement>}
        className="section-wrapper"
        style={{ position: 'relative', zIndex: 1 }}
      >
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <span className={`studio-kicker reveal ${inView ? 'in-view' : ''}`}>
              02 // Technical Architecture
            </span>
            <h2
              className={`reveal reveal-delay-1 ${inView ? 'in-view' : ''}`}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
                marginBottom: '10px',
                marginTop: '14px',
              }}
            >
              Technical Stack
            </h2>
            <p
              className={`reveal reveal-delay-2 ${inView ? 'in-view' : ''}`}
              style={{ color: 'var(--muted)', fontFamily: 'var(--font-mono)', fontSize: '0.84rem' }}
            >
              Grouped by layer — switch between structured BOM cards and 3D schematic.
            </p>
          </div>

          <div
            className={`reveal reveal-delay-2 ${inView ? 'in-view' : ''}`}
            style={{
              display: 'inline-flex',
              padding: '4px',
              borderRadius: '999px',
              background: 'var(--bg)',
              border: '1px solid var(--grid)',
            }}
          >
            <button
              onClick={() => setViewMode('list')}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: viewMode === 'list' ? 700 : 500,
                color: viewMode === 'list' ? 'var(--lime-ink)' : 'var(--muted)',
                background: viewMode === 'list' ? 'var(--lime)' : 'transparent',
                border: 'none',
                borderRadius: '999px',
                padding: '7px 16px',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              BOM List
            </button>
            <button
              onClick={() => setViewMode('sphere')}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: viewMode === 'sphere' ? 700 : 500,
                color: viewMode === 'sphere' ? 'var(--lime-ink)' : 'var(--muted)',
                background: viewMode === 'sphere' ? 'var(--lime)' : 'transparent',
                border: 'none',
                borderRadius: '999px',
                padding: '7px 16px',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              3D Schematic
            </button>
          </div>
        </div>

        {viewMode === 'list' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(Object.entries(SKILLS) as [string, { name: string; dot: string }[]][]).map(
              ([category, items], catIdx) => (
                <div
                  key={category}
                  className={`studio-card p-6 reveal reveal-delay-${catIdx + 2} ${inView ? 'in-view' : ''}`}
                >
                  <div className="flex items-center justify-between mb-5 pb-3 border-b border-[var(--grid)]">
                    <h3
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: 'var(--lime)',
                      }}
                    >
                      {category}
                    </h3>
                    <span className="font-mono text-[11px] text-[var(--muted)]">
                      {String(items.length).padStart(2, '0')} ITEMS
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {items.map((skill) => (
                      <span key={skill.name} className="skill-pill">
                        <span
                          style={{
                            width: '7px',
                            height: '7px',
                            borderRadius: '50%',
                            background: DOT_COLORS[skill.dot] ?? 'var(--muted)',
                            flexShrink: 0,
                          }}
                        />
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              )
            )}
          </div>
        ) : (
          <div
            className={`studio-card p-6 reveal ${inView ? 'in-view' : ''}`}
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
            }}
          >
            <TechGrid />
          </div>
        )}
      </div>
    </section>
  );
}
