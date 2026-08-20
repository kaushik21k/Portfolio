'use client';

import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import ClickSpark from '@/components/reactbits/ClickSpark';
import SectionBackground from '@/components/SectionBackground';
import { useSectionVisibility } from '@/hooks/useSectionVisibility';



export default function Hero() {
  const nameRef = useRef<HTMLHeadingElement>(null);
  const { ref, shouldMount, isActive } = useSectionVisibility('hero', '0px');

  // Letter-by-letter reveal on mount
  useEffect(() => {
    const el = nameRef.current;
    if (!el) return;
    const text = el.textContent ?? '';
    el.innerHTML = text
      .split('')
      .map((ch, i) =>
        `<span style="opacity:0.001;display:inline-block;transform-origin:left bottom;transform:translateX(60px) rotateX(40deg) skewX(10deg) skewY(5deg);transition:opacity 0.85s ${i * 0.04}s cubic-bezier(0.16, 1, 0.3, 1),transform 0.85s ${i * 0.04}s cubic-bezier(0.16, 1, 0.3, 1)">${ch === ' ' ? '&nbsp;' : ch}</span>`
      )
      .join('');
    const t = setTimeout(() => {
      el.querySelectorAll('span').forEach((s) => {
        (s as HTMLElement).style.opacity = '1';
        (s as HTMLElement).style.transform = 'none';
      });
    }, 120);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="hero"
      ref={ref as React.RefObject<HTMLElement>}
      style={{ minHeight: '90vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '100px 24px 60px', position: 'relative' }}
    >
      {/* Static gradient background centerpiece */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          background: "linear-gradient(135deg, rgba(47,111,237,0.05), rgba(255,62,127,0.05), rgba(255,210,63,0.05))",
          pointerEvents: 'none',
        }}
      />

      {/* Content above the physics layer */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1160px', margin: '0 auto', width: '100%' }}>


        <h1
          ref={nameRef}
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 9vw, 7.5rem)', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.0, letterSpacing: '-0.02em', marginBottom: '16px', perspective: '1200px' }}
          aria-label="Kaushik K"
        >
          Kaushik K
        </h1>

        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'clamp(0.9rem, 2vw, 1.15rem)', color: 'var(--muted)', letterSpacing: '0.04em', marginBottom: '36px' }}>
          Software Developer &middot; Full-Stack Engineer
        </p>

        <p style={{ maxWidth: '560px', fontSize: '1.05rem', color: 'var(--body)', marginBottom: '40px', lineHeight: 1.75 }}>
          Computer Science student with hands-on experience in web development using React.js, Python, and Full-Stack technologies.
          Passionate about building efficient software solutions and eager to contribute to real-world projects.
        </p>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '56px' }}>
          <ClickSpark sparkColor="#FF3E7F" sparkCount={8} duration={500}>
            <a href="#projects" className="btn-primary" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
              View Projects
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
          </ClickSpark>
          <ClickSpark sparkColor="#2F6FED" sparkCount={6} duration={400}>
            <a href="https://github.com/kaushik21k" target="_blank" rel="noopener noreferrer" className="btn-secondary">
              GitHub
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
            </a>
          </ClickSpark>
        </div>

        <div className="title-block" style={{ maxWidth: '580px' }}>
          <div className="title-block-row">
            <div className="title-block-cell" style={{ flex: 2 }}><span className="title-block-label">Drawn by</span><span className="title-block-value">Kaushik K</span></div>
            <div className="title-block-cell"><span className="title-block-label">Status</span><span className="title-block-value" style={{ color: 'var(--green)' }}>● Seeking Internships</span></div>
            <div className="title-block-cell"><span className="title-block-label">Rev</span><span className="title-block-value">B</span></div>
          </div>
          <div className="title-block-row">
            <div className="title-block-cell" style={{ flex: 2 }}><span className="title-block-label">Location</span><span className="title-block-value">Chennai, India</span></div>
            <div className="title-block-cell" style={{ flex: 2 }}><span className="title-block-label">Focus</span><span className="title-block-value" style={{ color: 'var(--pink)' }}>Full-Stack &amp; AI</span></div>
          </div>
        </div>

        <div style={{ position: 'absolute', bottom: '-40px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', opacity: 0.45 }} aria-hidden="true">
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>scroll</span>
          <div style={{ width: '1px', height: '36px', background: 'linear-gradient(to bottom, var(--ink), transparent)', animation: 'scrollPulse 2s ease-in-out infinite' }} />
        </div>
      </div>

      <style>{`@keyframes scrollPulse { 0%,100%{opacity:0.4;} 50%{opacity:1;} }`}</style>
    </section>
  );
}
