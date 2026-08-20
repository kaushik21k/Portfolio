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
  { key: 'repos',     label: 'Public Repos',    suffix: '',   accentColor: 'var(--blue)' },
  { key: 'followers', label: 'GitHub Followers', suffix: '',   accentColor: 'var(--pink)' },
  { key: 'skills',    label: 'Tech Stack Skills', suffix: '+',  accentColor: 'var(--green)' },
  { key: 'proj',      label: 'Featured Projects', suffix: '',  accentColor: 'var(--yellow)' },
];

export default function Stats({ user, lastUpdated, error }: StatsProps) {
  const { ref: inViewRef, inView } = useInView();
  const { ref: visRef, shouldMount, isActive } = useSectionVisibility('stats');

  const stats: Record<string, number> = {
    repos:     user?.public_repos ?? 10,
    followers: user?.followers ?? 1,
    skills:    18,
    proj:      6,
  };

  const formattedDate = (() => {
    try {
      return new Date(lastUpdated).toLocaleString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit',
      });
    } catch {
      return lastUpdated;
    }
  })();

  return (
    <section
      id="stats"
      ref={(node) => {
        (inViewRef as React.MutableRefObject<HTMLElement | null>).current = node;
        (visRef as React.MutableRefObject<HTMLElement | null>).current = node;
      }}
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      {/* LightRays — converging accent-blue rays draw the eye toward count-up numbers */}
      <SectionBackground
        shouldMount={shouldMount}
        isActive={isActive}
        fallbackBg="linear-gradient(180deg, rgba(47,111,237,0.04), transparent)"
      >
        <LightRays
          raysOrigin="top-center"
          raysColor="#2F6FED"
          raysSpeed={0.6}
          lightSpread={1.8}
          rayLength={1.2}
          pulsating={false}
          fadeDistance={0.8}
          saturation={0.7}
          followMouse={false}
          mouseInfluence={0}
          style={{ opacity: 0.22 }}
        />
      </SectionBackground>

      <div className="section-wrapper" style={{ position: 'relative', zIndex: 1 }}>

        <h2
          className={`reveal reveal-delay-1 ${inView ? 'in-view' : ''}`}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.9rem, 4vw, 3rem)',
            marginBottom: '8px',
            marginTop: '8px',
          }}
        >
          Live Stats
        </h2>
        <p
          className={`reveal reveal-delay-2 ${inView ? 'in-view' : ''}`}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
            color: 'var(--muted)',
            marginBottom: '48px',
          }}
        >
          {error
            ? `⚠ ${error}`
            : `Fetched live from GitHub API · Last updated: ${formattedDate}`}
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '20px',
        }}>
          {STAT_DATA.map((stat, i) => {
            const value = stats[stat.key];
            return (
              <div
                key={stat.key}
                className={`stat-card reveal reveal-delay-${i + 2} ${inView ? 'in-view' : ''}`}
                style={{ borderTopColor: stat.accentColor, borderTopWidth: '3px' }}
              >
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '3rem',
                  fontWeight: 700,
                  color: stat.accentColor,
                  lineHeight: 1,
                  marginBottom: '8px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'baseline',
                  gap: '2px',
                }}>
                  {/* CountUp fires when inView becomes true */}
                  {inView
                    ? <CountUp to={value} duration={1.5} />
                    : <span>0</span>
                  }
                  {stat.suffix && (
                    <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>{stat.suffix}</span>
                  )}
                </div>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--muted)',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                }}>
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
