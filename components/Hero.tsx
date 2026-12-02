'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import ClickSpark from '@/components/reactbits/ClickSpark';
import HeroPortraitReveal from '@/components/HeroPortraitReveal';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const backdropY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const backdropScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);

  // Staggered letter reveal on mount
  useEffect(() => {
    const el = nameRef.current;
    if (!el) return;
    const text = el.textContent ?? '';
    el.innerHTML = text
      .split('')
      .map(
        (ch, i) =>
          `<span style="opacity:0.001;display:inline-block;transform-origin:left bottom;transform:translateY(36px) rotateX(35deg);transition:opacity 0.75s ${
            i * 0.035
          }s cubic-bezier(0.16, 1, 0.3, 1),transform 0.75s ${
            i * 0.035
          }s cubic-bezier(0.16, 1, 0.3, 1)">${ch === ' ' ? '&nbsp;' : ch}</span>`
      )
      .join('');
    const t = setTimeout(() => {
      el.querySelectorAll('span').forEach((s) => {
        (s as HTMLElement).style.opacity = '1';
        (s as HTMLElement).style.transform = 'none';
      });
    }, 90);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '116px 24px 72px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Scroll-linked Cinema Studio Backdrop */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          y: backdropY,
          scale: backdropScale,
          pointerEvents: 'none',
        }}
      >
        <Image
          src="/assets/studio/hero-cinema-backdrop.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-55 dark:opacity-75"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, var(--bg) 0%, color-mix(in srgb, var(--bg) 82%, transparent) 48%, color-mix(in srgb, var(--bg) 45%, transparent) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, transparent 55%, var(--bg) 100%)',
          }}
        />
      </motion.div>

      {/* Studio Reticle Grid */}
      <div
        aria-hidden="true"
        className="studio-grid-bg absolute inset-0 pointer-events-none opacity-35"
        style={{ zIndex: 0 }}
      />

      {/* Main Split Stage */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '1200px',
          margin: '0 auto',
          width: '100%',
        }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
      >
        {/* Left Column: Typography, CTAs, Cinema Slate */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="studio-kicker mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--lime)] animate-pulse" />
            Available for Internships &amp; Full-Stack Roles
          </motion.div>

          <h1
            ref={nameRef}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3.2rem, 8vw, 6.4rem)',
              fontWeight: 700,
              color: 'var(--ink)',
              lineHeight: 0.98,
              letterSpacing: '-0.03em',
              marginBottom: '18px',
              perspective: '1200px',
            }}
            aria-label="Kaushik K"
          >
            Kaushik K
          </h1>

          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'clamp(0.88rem, 1.7vw, 1.08rem)',
              color: 'var(--lime)',
              letterSpacing: '0.05em',
              marginBottom: '22px',
            }}
          >
            Full-Stack Engineer &middot; AI Systems &amp; Interactive 3D
          </p>

          <p
            style={{
              maxWidth: '560px',
              fontSize: '1.05rem',
              color: 'var(--body)',
              marginBottom: '34px',
              lineHeight: 1.75,
            }}
          >
            Computer Science Engineering student shipping production React, Next.js, Python, and AI vision software.
            Turning complex workflows—from offline emergency networks to 3D CNC tooling—into crisp digital experiences.
          </p>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '42px' }}>
            <ClickSpark sparkColor="#D6FF3E" sparkCount={10} duration={500}>
              <a
                href="#projects"
                className="btn-lime"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Explore Projects
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </ClickSpark>

            <ClickSpark sparkColor="#5B8FFF" sparkCount={8} duration={450}>
              <a
                href="https://github.com/kaushik21k"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                GitHub
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
            </ClickSpark>
          </div>

          {/* Cinema Slate Metadata */}
          <div className="cinema-slate w-full max-w-[580px]">
            <div className="title-block-row">
              <div className="title-block-cell">
                <span className="title-block-label">Builder</span>
                <span className="title-block-value">Kaushik K</span>
              </div>
              <div className="title-block-cell">
                <span className="title-block-label">Status</span>
                <span className="title-block-value" style={{ color: 'var(--green)' }}>
                  ● Seeking Roles
                </span>
              </div>
              <div className="title-block-cell">
                <span className="title-block-label">Location</span>
                <span className="title-block-value">Chennai, IN</span>
              </div>
            </div>
            <div className="title-block-row">
              <div className="title-block-cell">
                <span className="title-block-label">Core Stack</span>
                <span className="title-block-value">React · Next.js · Python · FastAPI</span>
              </div>
              <div className="title-block-cell">
                <span className="title-block-label">Focus</span>
                <span className="title-block-value" style={{ color: 'var(--pink)' }}>
                  Full-Stack &amp; Applied AI
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Dual-State Portrait Reveal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <HeroPortraitReveal />
        </motion.div>
      </div>
    </section>
  );
}
