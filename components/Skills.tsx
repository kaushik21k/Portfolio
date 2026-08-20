'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useInView } from '@/hooks/useInView';
import { useSectionVisibility } from '@/hooks/useSectionVisibility';
import SectionBackground from '@/components/SectionBackground';

const RippleGrid = dynamic(() => import('@/components/reactbits/RippleGrid'), { ssr: false });
const TechGrid = dynamic(() => import('@/components/TechGrid'), { ssr: false });
const Strands = dynamic(() => import('@/components/reactbits/Strands'), { ssr: false });

const SKILLS = {
  Languages: [
    { name: 'C / C++', dot: 'blue' },
    { name: 'JAVA', dot: 'pink' },
    { name: 'JavaScript', dot: 'yellow' },
    { name: 'Python', dot: 'green' },
    { name: 'SQL', dot: 'green' },
    { name: 'PHP', dot: 'blue' },
  ],
  Frameworks: [
    { name: 'React.js', dot: 'blue' },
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
    { name: 'Docker', dot: 'ink' },
  ],
};

const DOT_COLORS: Record<string, string> = {
  blue:   'var(--blue)',
  pink:   'var(--pink)',
  yellow: 'var(--yellow)',
  green:  'var(--green)',
  ink:    'var(--ink)',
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
      ref={(node) => {
        (inViewRef as React.MutableRefObject<HTMLElement | null>).current = node;
        (visRef as React.MutableRefObject<HTMLElement | null>).current = node;
      }}
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      <SectionBackground
        shouldMount={shouldMount}
        isActive={isActive}
        fallbackBg="transparent"
      >
        <Strands
          colors={["#5B8FFF", "#FF6B9E", "#2EE5B6", "#FFE066"]}
          count={5}
          speed={0.3}
          amplitude={2.2}
          waviness={0.8}
          thickness={0.8}
          glow={2.6}
          taper={0.3}
          spread={2.0}
          intensity={0.8}
          opacity={0.45}
          scale={1.2}
        />
      </SectionBackground>

      <div className="section-wrapper" style={{ position: 'relative', zIndex: 1 }}>

        <h2
          className={`reveal reveal-delay-1 ${inView ? 'in-view' : ''}`}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.9rem, 4vw, 3rem)',
            marginBottom: '12px',
            marginTop: '8px',
          }}
        >
          Technical Parts List
        </h2>
        <p
          className={`reveal reveal-delay-2 ${inView ? 'in-view' : ''}`}
          style={{ color: 'var(--muted)', marginBottom: '32px', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}
        >
          Grouped by category — like a BOM for a real product.
        </p>

        {/* View Switcher */}
        <div
          className={`reveal reveal-delay-2 ${inView ? 'in-view' : ''}`}
          style={{
            display: 'flex',
            gap: '8px',
            marginBottom: '32px',
            paddingBottom: '12px',
          }}
        >
          <button
            onClick={() => setViewMode('list')}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              fontWeight: viewMode === 'list' ? 700 : 400,
              color: viewMode === 'list' ? 'var(--blue)' : 'var(--muted)',
              background: viewMode === 'list' ? 'color-mix(in srgb, var(--blue) 8%, var(--bg))' : 'transparent',
              border: viewMode === 'list' ? '1.5px solid var(--blue)' : '1.5px solid transparent',
              borderRadius: '4px',
              padding: '6px 12px',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            [ BOM LIST ]
          </button>
          <button
            onClick={() => setViewMode('sphere')}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              fontWeight: viewMode === 'sphere' ? 700 : 400,
              color: viewMode === 'sphere' ? 'var(--pink)' : 'var(--muted)',
              background: viewMode === 'sphere' ? 'color-mix(in srgb, var(--pink) 8%, var(--bg))' : 'transparent',
              border: viewMode === 'sphere' ? '1.5px solid var(--pink)' : '1.5px solid transparent',
              borderRadius: '4px',
              padding: '6px 12px',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            [ 3D SCHEMATIC ]
          </button>
        </div>

        {viewMode === 'list' ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '32px',
            }}
          >
            {(Object.entries(SKILLS) as [string, { name: string; dot: string }[]][]).map(
              ([category, items], catIdx) => (
                <div
                  key={category}
                  className={`reveal reveal-delay-${catIdx + 2} ${inView ? 'in-view' : ''}`}
                >
                  <h3 style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--muted)',
                    marginBottom: '16px',
                    paddingBottom: '8px',
                  }}>
                    {category}
                  </h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {items.map((skill) => (
                      <span key={skill.name} className="skill-pill">
                        <span style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          background: DOT_COLORS[skill.dot] ?? 'var(--muted)',
                          flexShrink: 0,
                        }} />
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
            className={`reveal ${inView ? 'in-view' : ''}`}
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
