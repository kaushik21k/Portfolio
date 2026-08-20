import { getGitHubData } from '@/lib/github';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Stats from '@/components/Stats';
import Contact from '@/components/Contact';
import ClientShell from '@/components/ClientShell';

const LOGOS = ["KAUSHIK", "FULLSTACK", "AI ENTHUSIAST", "DEVELOPER", "CREATIVE", "ENGINEERING"];

// Server Component — fetches GitHub data on the server so first paint has real content
export default async function Home() {
  const { user, repos, lastUpdated, error } = await getGitHubData();

  return (
    <ClientShell>
      <Nav />
      <main>
        <Hero />

        {/* Marquee from Example */}
        <div style={{ background: 'var(--bg)', borderTop: '1px solid var(--grid)', borderBottom: '1px solid var(--grid)', paddingTop: '20px', paddingBottom: '20px', overflow: 'hidden' }}>
          <div className="marquee-container" style={{ padding: '12px 0' }}>
            <div className="marquee-content">
              {[...LOGOS, ...LOGOS, ...LOGOS].map((logo, i) => (
                <span
                  key={i}
                  style={{
                    color: 'var(--muted)',
                    fontSize: '0.7rem',
                    letterSpacing: '0.3em',
                    textTransform: 'uppercase',
                    fontWeight: 500,
                    marginRight: '64px',
                    display: 'inline-block'
                  }}
                >
                  {logo}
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
              animation: marquee 15s linear infinite;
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


