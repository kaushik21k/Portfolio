'use client';

import dynamic from 'next/dynamic';
import { useInView } from '@/hooks/useInView';
import { useSectionVisibility } from '@/hooks/useSectionVisibility';
import SectionBackground from '@/components/SectionBackground';
import CountUp from '@/components/reactbits/CountUp';
import { GitHubUser } from '@/types/github';

const LightRays = dynamic(() => import('@/components/reactbits/LightRays'), { ssr: false });

interface StatsProps {
  user: GitHubUser | null;
  lastUpdated: string;
  error?: string;
}

const STAT_DATA = [
  { key: 'repos', label: 'Public Repos', suffix: '', accentColor: 'var(--lime)' },
  { key: 'followers', label: 'GitHub Followers', suffix: '', accentColor: 'var(--blue)' },
  { key: 'skills', label: 'Tech Stack Skills', suffix: '+', accentColor: 'var(--green)' },
  { key: 'proj', label: 'Featured Projects', suffix: '', accentColor: 'var(--pink)' },
];

export default function Stats({ user, lastUpdated, error }: StatsProps) {
  const { ref: inViewRef, inView } = useInView();
  const { ref: visRef, shouldMount, isActive } = useSectionVisibility('stats');

  const stats: Record<string, number> = {
    repos: user?.public_repos ?? 10,
    followers: user?.followers ?? 1,
    skills: 19,
    proj: 6,
  };

  const formattedDate = (() => {
    try {
      return new Date(lastUpdated).toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return lastUpdated;
    }
  })();

  return (
    <section
      id="stats"
      ref={visRef as React.RefObject<HTMLElement>}
      style={{ background: 'var(--panel)', position: 'relative', overflow: 'hidden' }}
    >
      <SectionBackground
        shouldMount={shouldMount}
        isActive={isActive}
        fallbackBg="linear-gradient(180deg, rgba(214,255,62,0.04), transparent)"
      >
        <LightRays
          raysOrigin="top-center"
          raysColor="#D6FF3E"
          raysSpeed={0.55}
          lightSpread={1.7}
          rayLength={1.2}
          pulsating={false}
          fadeDistance={0.85}
          saturation={0.8}
          followMouse={false}
          mouseInfluence={0}
          style={{ opacity: 0.16 }}
        />
      </SectionBackground>

      <div
        ref={inViewRef as React.RefObject<HTMLDivElement>}
        className="section-wrapper"
        style={{ position: 'relative', zIndex: 1 }}
      >
        <span className={`studio-kicker reveal ${inView ? 'in-view' : ''}`}>
          04 // Live Telemetry
        </span>
        <h2
          className={`reveal reveal-delay-1 ${inView ? 'in-view' : ''}`}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
            marginBottom: '8px',
            marginTop: '14px',
          }}
        >
          Studio Telemetry
        </h2>
        <p
          className={`reveal reveal-delay-2 ${inView ? 'in-view' : ''}`}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            color: 'var(--muted)',
            marginBottom: '44px',
          }}
        >
          {error ? `⚠ ${error}` : `Synced with GitHub REST API · Updated ${formattedDate}`}
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {STAT_DATA.map((stat, i) => {
            const value = stats[stat.key];
            return (
              <div
                key={stat.key}
                className={`stat-card reveal reveal-delay-${i + 2} ${inView ? 'in-view' : ''}`}
                style={{ borderTop: `3px solid ${stat.accentColor}` }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2.4rem, 4vw, 3.3rem)',
                    fontWeight: 700,
                    color: stat.accentColor,
                    lineHeight: 1,
                    marginBottom: '10px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'baseline',
                    gap: '2px',
                  }}
                >
                  {inView ? <CountUp to={value} duration={1.4} /> : <span>0</span>}
                  {stat.suffix && (
                    <span style={{ fontSize: '1.35rem', fontWeight: 600 }}>{stat.suffix}</span>
                  )}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: 'var(--muted)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
