'use client';

import { useRef, useCallback, useState, useEffect } from 'react';
import { useInView } from '@/hooks/useInView';
import { GitHubRepo } from '@/types/github';
import GlareHover from '@/components/reactbits/GlareHover';
import StarBorder from '@/components/reactbits/StarBorder';

interface ProjectsProps {
  repos: GitHubRepo[];
}

type TabId = 'projects' | 'certificates';

const TABS: { id: TabId; label: string }[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
];

const CERTIFICATES = [
  { title: "AI-ML Virtual Internship", org: "Google Developers / AICTE", file: "virtual internship Eduskills.pdf", date: "Oct – Dec 2025" },
  { title: "Artificial Intelligence Fundamentals", org: "IBM SkillsBuild", file: "KAUSHIK K_24CS0416.pdf", date: "May 2026" },
  { title: "Data Analytics with Python", org: "NPTEL (Elite)", file: "24CS0416_Kaushik K nptel sem 3.pdf", date: "Jan – Apr 2026" },
  { title: "Introduction to Internet of Things", org: "NPTEL (Elite)", file: "kaushik-k sem 3.pdf", date: "Jul – Oct 2025" },
  { title: "CCNA: Introduction to Networks", org: "Cisco Networking Academy", file: "Introduction_to_Cybersecurity_certificate_ sem 1.pdf", date: "Nov 2025" },
  { title: "Creator Studio Delivery Accreditation", org: "ServiceNow", file: "service now/", date: "May 2026" },
  { title: "Full Stack Web Development Intern", org: "eSoft IT Solutions", file: "intership certificate.jpg", date: "Offline Internship" },
];

const ACCENT_PAIRS: [string, string][] = [
  ['var(--blue)',   'var(--green)'],
  ['var(--pink)',   'var(--blue)'],
  ['var(--green)',  'var(--yellow)'],
  ['var(--yellow)', 'var(--pink)'],
  ['var(--blue)',   'var(--pink)'],
  ['var(--green)',  'var(--blue)'],
];

const LANG_COLORS: Record<string, string> = {
  TypeScript: 'var(--blue)',
  JavaScript: 'var(--yellow)',
  HTML:       'var(--pink)',
  CSS:        'var(--green)',
  Python:     'var(--green)',
};

function cleanName(name: string) {
  return name.replace(/-$/, '');
}

function ProjectCard({ repo, index }: { repo: GitHubRepo; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [accent1, accent2] = ACCENT_PAIRS[index % ACCENT_PAIRS.length];

  return (
    <GlareHover
      width="100%"
      height="100%"
      background="var(--panel)"
      borderRadius="8px"
      borderColor="transparent"
      glareColor="#ffffff"
      glareOpacity={0.08}
      glareAngle={-30}
      glareSize={200}
      transitionDuration={600}
      className="project-card"
      style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '24px' }}
    >
      <div style={{ height: '3px', background: `linear-gradient(90deg, ${accent1}, ${accent2})`, borderRadius: '2px', margin: '-24px -24px 20px', position: 'relative', zIndex: 1 }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', position: 'relative', zIndex: 1 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--muted)', letterSpacing: '0.08em' }}>
          PROJ.{String(index + 1).padStart(2, '0')}
        </span>
        <a href={repo.html_url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--muted)' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/></svg>
        </a>
      </div>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--ink)', marginBottom: '10px', position: 'relative', zIndex: 1 }}>{cleanName(repo.name)}</h3>
      <p style={{ fontSize: '0.88rem', color: 'var(--body)', lineHeight: 1.65, flex: 1, position: 'relative', zIndex: 1 }}>{repo.description ?? 'A hands-on project exploring real-world engineering challenges.'}</p>
      <div style={{ marginTop: '20px', paddingTop: '12px', display: 'flex', alignItems: 'center', gap: '10px', position: 'relative', zIndex: 1 }}>
        {repo.language && (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: LANG_COLORS[repo.language] ?? 'var(--muted)', fontWeight: 600 }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: LANG_COLORS[repo.language] ?? 'var(--muted)' }} />
            {repo.language}
          </span>
        )}
      </div>
    </GlareHover>
  );
}

export default function Projects({ repos }: ProjectsProps) {
  const { ref, inView } = useInView();
  const [activeTab, setActiveTab] = useState<TabId>('projects');

  useEffect(() => {
    const handler = (e: Event) => {
      const tab = (e as CustomEvent).detail as TabId;
      setActiveTab(tab);
    };
    window.addEventListener('set-project-tab', handler);
    return () => window.removeEventListener('set-project-tab', handler);
  }, []);

  return (
    <section
      id="projects"
      ref={ref as React.RefObject<HTMLElement>}
      style={{
        background: 'var(--panel)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Grid background removed */}

      <div className="section-wrapper" style={{ position: 'relative', zIndex: 1 }}>


        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px', marginBottom: '48px' }}>
          <div>
            <h2 className={`reveal reveal-delay-1 ${inView ? 'in-view' : ''}`} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.9rem, 4vw, 3rem)', marginBottom: '8px', marginTop: '8px' }}>
              Portfolio Showcase
            </h2>
            <p className={`reveal reveal-delay-2 ${inView ? 'in-view' : ''}`} style={{ color: 'var(--muted)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
              {activeTab === 'projects' ? 'Real repos — all shipped.' : 'Verified achievements and learning milestones.'}
            </p>
          </div>

          <div className={`reveal reveal-delay-2 ${inView ? 'in-view' : ''}`} style={{ display: 'flex', background: 'var(--bg)', padding: '4px', borderRadius: '32px', boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.05)' }}>
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '8px 20px',
                  borderRadius: '28px',
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: activeTab === tab.id ? 700 : 400,
                  color: activeTab === tab.id ? '#fff' : 'var(--muted)',
                  background: activeTab === tab.id ? 'var(--ink)' : 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div key={activeTab} className="reveal in-view">
          {activeTab === 'projects' && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px', alignItems: 'stretch' }}>
                {repos.map((repo, i) => (
                  <div key={repo.id} className={`reveal reveal-delay-${Math.min(i + 1, 5)} in-view`} style={{ display: 'flex' }}>
                    <ProjectCard repo={repo} index={i} />
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '48px' }}>
                <StarBorder
                  as="a"
                  href="https://github.com/kaushik21k?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  color="var(--blue)"
                  speed="5s"
                  thickness={2}
                  innerClassName="inline-flex items-center gap-2 font-mono text-xs font-semibold px-5 py-2.5 rounded-[6px] bg-[var(--panel)] text-[var(--ink)] cursor-pointer"
                  style={{ borderRadius: '8px', textDecoration: 'none' }}
                >
                  View All Repos
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/></svg>
                </StarBorder>
              </div>
            </>
          )}

          {activeTab === 'certificates' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
              {CERTIFICATES.map((cert, i) => (
                <div key={i} className={`reveal reveal-delay-${Math.min(i + 1, 5)} in-view`}>
                  <GlareHover
                    width="100%"
                    height="100%"
                    background="var(--panel)"
                    borderRadius="8px"
                    borderColor="transparent"
                    glareColor="#ffffff"
                    glareOpacity={0.08}
                    glareAngle={-30}
                    glareSize={200}
                    transitionDuration={600}
                    className="project-card"
                    style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '24px' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', position: 'relative', zIndex: 1 }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--muted)', textTransform: 'uppercase' }}>Achievement</span>
                      <a href={`/assets/certificates/${cert.file}`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--blue)' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/></svg>
                      </a>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: 'var(--ink)', marginBottom: '8px', position: 'relative', zIndex: 1 }}>{cert.title}</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--body)', lineHeight: 1.5, flex: 1, position: 'relative', zIndex: 1 }}>{cert.org}</p>
                    <div style={{ marginTop: '12px', paddingTop: '8px', position: 'relative', zIndex: 1 }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--muted)' }}>{cert.date}</span>
                    </div>
                  </GlareHover>
                </div>
              ))}
            </div>
          )}


        </div>
      </div>
    </section>
  );
}
