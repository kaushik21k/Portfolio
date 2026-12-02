import { getGitHubData } from '@/lib/github';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Stats from '@/components/Stats';
import Contact from '@/components/Contact';
import ClientShell from '@/components/ClientShell';

const LOGOS = [
  'KAUSHIK K',
  'FULL-STACK ENGINEER',
  'AI VISION SYSTEMS',
  'NEXT.JS & REACT',
  'PYTHON & FASTAPI',
  'INTERACTIVE 3D',
];

// Server Component — fetches GitHub data on the server so first paint has real content
export default async function Home() {
  const { user, repos, lastUpdated, error } = await getGitHubData();

  return (
    <ClientShell>
      <Nav />
      <main>
        <Hero />

        {/* Studio Ticker */}
        <div
          style={{
            background: 'var(--panel)',
            borderTop: '1px solid var(--grid)',
            borderBottom: '1px solid var(--grid)',
            padding: '16px 0',
            overflow: 'hidden',
          }}
        >
          <div className="marquee-container">
            <div className="marquee-content">
              {[...LOGOS, ...LOGOS, ...LOGOS].map((logo, i) => (
                <span
                  key={i}
                  style={{
                    color: 'var(--muted)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    letterSpacing: '0.26em',
                    textTransform: 'uppercase',
                    fontWeight: 500,
                    marginRight: '48px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '48px',
                  }}
                >
                  <span>{logo}</span>
                  <span style={{ color: 'var(--lime)', fontSize: '0.6rem' }}>◆</span>
                </span>
              ))}
            </div>
          </div>
          <style>{`
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-33.333%); }
            }
            .marquee-container {
              width: 100%;
              overflow: hidden;
            }
            .marquee-content {
              display: flex;
              white-space: nowrap;
              width: max-content;
              animation: marquee 18s linear infinite;
            }
          `}</style>
        </div>

        <About />
        <Skills />
        <Projects repos={repos} />
        <Stats user={user} lastUpdated={lastUpdated} error={error} />
        <Contact />
      </main>
    </ClientShell>
  );
}
