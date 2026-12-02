'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { GitHubRepo } from '@/types/github';
import GlareHover from '@/components/reactbits/GlareHover';
import StarBorder from '@/components/reactbits/StarBorder';

interface ProjectsProps {
  repos: GitHubRepo[];
}

type TabId = 'projects' | 'certificates';
type FilterCategory = 'all' | 'ai' | 'fullstack' | 'systems';

const TABS: { id: TabId; label: string }[] = [
  { id: 'projects', label: 'Featured Work' },
  { id: 'certificates', label: 'Certificates' },
];

const FILTERS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI & Vision' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'systems', label: '3D & Systems' },
];

const CERTIFICATES = [
  { title: 'AI-ML Virtual Internship', org: 'Google Developers / AICTE', file: 'virtual internship Eduskills.pdf', date: 'Oct – Dec 2025' },
  { title: 'Artificial Intelligence Fundamentals', org: 'IBM SkillsBuild', file: 'KAUSHIK K_24CS0416.pdf', date: 'May 2026' },
  { title: 'Data Analytics with Python', org: 'NPTEL (Elite)', file: '24CS0416_Kaushik K nptel sem 3.pdf', date: 'Jan – Apr 2026' },
  { title: 'Introduction to Internet of Things', org: 'NPTEL (Elite)', file: 'kaushik-k sem 3.pdf', date: 'Jul – Oct 2025' },
  { title: 'CCNA: Introduction to Networks', org: 'Cisco Networking Academy', file: 'Introduction_to_Cybersecurity_certificate_ sem 1.pdf', date: 'Nov 2025' },
  { title: 'Creator Studio Delivery Accreditation', org: 'ServiceNow', file: 'service now/', date: 'May 2026' },
  { title: 'Full Stack Web Development Intern', org: 'eSoft IT Solutions', file: 'intership certificate.jpg', date: 'Offline Internship' },
];

const ACCENT_PAIRS: [string, string][] = [
  ['var(--lime)', 'var(--blue)'],
  ['var(--pink)', 'var(--blue)'],
  ['var(--green)', 'var(--lime)'],
  ['var(--yellow)', 'var(--pink)'],
  ['var(--blue)', 'var(--green)'],
  ['var(--lime)', 'var(--pink)'],
];

const LANG_COLORS: Record<string, string> = {
  TypeScript: 'var(--blue)',
  JavaScript: 'var(--yellow)',
  HTML: 'var(--pink)',
  CSS: 'var(--green)',
  Python: 'var(--lime)',
};

function cleanName(name: string) {
  return name.replace(/-$/, '').replace(/-/g, ' ');
}

function getRepoCategory(repo: GitHubRepo): FilterCategory {
  const text = `${repo.name} ${repo.description ?? ''} ${(repo.topics ?? []).join(' ')}`.toLowerCase();
  if (text.includes('ai') || text.includes('food') || text.includes('recognition')) return 'ai';
  if (text.includes('3d') || text.includes('offline') || text.includes('milling') || text.includes('workflow')) return 'systems';
  return 'fullstack';
}

function ProjectVisualHeader({ repo, accent1, accent2, index }: { repo: GitHubRepo; accent1: string; accent2: string; index: number }) {
  return (
    <div
      className="relative w-full h-36 rounded-xl overflow-hidden mb-5"
      style={{
        background: `radial-gradient(circle at 20% 20%, color-mix(in srgb, ${accent1} 26%, transparent), transparent 60%), radial-gradient(circle at 85% 80%, color-mix(in srgb, ${accent2} 24%, transparent), transparent 60%), var(--panel-2)`,
        border: '1px solid var(--grid)',
      }}
    >
      {/* Subtle studio grid inside cover */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--grid) 1px, transparent 1px), linear-gradient(to bottom, var(--grid) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Geometric focal emblem */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-20 h-20 rounded-2xl rotate-12 transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110"
          style={{
            border: `1.5px solid ${accent1}`,
            boxShadow: `0 0 32px color-mix(in srgb, ${accent1} 30%, transparent)`,
            background: `linear-gradient(135deg, color-mix(in srgb, ${accent1} 16%, transparent), color-mix(in srgb, ${accent2} 10%, transparent))`,
          }}
        />
        <div
          className="absolute w-10 h-10 rounded-full -translate-x-6 translate-y-4"
          style={{
            border: `1px solid ${accent2}`,
            background: `color-mix(in srgb, ${accent2} 18%, transparent)`,
          }}
        />
      </div>

      {/* Top HUD */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
        <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 font-mono text-[10px] tracking-[0.12em] text-white/85">
          REEL.{String(index + 1).padStart(2, '0')}
        </span>
        {repo.homepage && (
          <span className="px-2.5 py-1 rounded-full bg-[#D6FF3E]/15 border border-[#D6FF3E]/40 font-mono text-[10px] tracking-[0.1em] text-[#D6FF3E]">
            LIVE DEMO
          </span>
        )}
      </div>
    </div>
  );
}

function ProjectCard({
  repo,
  index,
  featured,
  onSelect,
}: {
  repo: GitHubRepo;
  index: number;
  featured: boolean;
  onSelect: () => void;
}) {
  const [accent1, accent2] = ACCENT_PAIRS[index % ACCENT_PAIRS.length];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={featured ? 'md:col-span-2 lg:col-span-1 flex' : 'flex'}
    >
      <div onClick={onSelect} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onSelect()} className="w-full group">
        <GlareHover
          width="100%"
          height="100%"
          background="var(--panel)"
          borderRadius="16px"
          borderColor="var(--grid)"
          glareColor="#D6FF3E"
          glareOpacity={0.07}
          glareAngle={-30}
          glareSize={240}
          transitionDuration={600}
          className="project-card"
          style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '20px' }}
        >
          <ProjectVisualHeader repo={repo} accent1={accent1} accent2={accent2} index={index} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '10px', position: 'relative', zIndex: 1 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.22rem', fontWeight: 700, color: 'var(--ink)' }}>
              {cleanName(repo.name)}
            </h3>
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Open ${repo.name} on GitHub`}
              style={{ color: 'var(--muted)' }}
              className="hover:text-[var(--lime)] transition-colors p-1"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
              </svg>
            </a>
          </div>

          <p style={{ fontSize: '0.9rem', color: 'var(--body)', lineHeight: 1.65, flex: 1, position: 'relative', zIndex: 1 }}>
            {repo.description ?? 'A hands-on project exploring real-world engineering challenges.'}
          </p>

          <div style={{ marginTop: '18px', paddingTop: '14px', borderTop: '1px solid var(--grid)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
            <div className="flex items-center gap-2 flex-wrap">
              {repo.language && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: LANG_COLORS[repo.language] ?? 'var(--muted)', fontWeight: 600 }}>
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: LANG_COLORS[repo.language] ?? 'var(--muted)' }} />
                  {repo.language}
                </span>
              )}
              {(repo.topics ?? []).slice(0, 2).map((topic) => (
                <span
                  key={topic}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.66rem',
                    padding: '2px 8px',
                    borderRadius: '999px',
                    background: 'var(--panel-2)',
                    color: 'var(--muted)',
                  }}
                >
                  #{topic}
                </span>
              ))}
            </div>
            <span className="font-mono text-[11px] text-[var(--lime)] opacity-80 group-hover:opacity-100">
              Inspect →
            </span>
          </div>
        </GlareHover>
      </div>
    </motion.div>
  );
}

export default function Projects({ repos }: ProjectsProps) {
  const { ref, inView } = useInView();
  const [activeTab, setActiveTab] = useState<TabId>('projects');
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepo | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const tab = (e as CustomEvent).detail as TabId;
      setActiveTab(tab);
    };
    window.addEventListener('set-project-tab', handler);
    return () => window.removeEventListener('set-project-tab', handler);
  }, []);

  const filteredRepos = useMemo(() => {
    if (filter === 'all') return repos;
    return repos.filter((r) => getRepoCategory(r) === filter);
  }, [repos, filter]);

  return (
    <section
      id="projects"
      ref={ref as React.RefObject<HTMLElement>}
      style={{
        background: 'var(--bg)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="section-wrapper" style={{ position: 'relative', zIndex: 1 }}>
        <div className="flex flex-wrap justify-between items-end gap-6 mb-10">
          <div>
            <span className={`studio-kicker reveal ${inView ? 'in-view' : ''}`}>
              03 // Production Reel
            </span>
            <h2
              className={`reveal reveal-delay-1 ${inView ? 'in-view' : ''}`}
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4.5vw, 3.25rem)', marginBottom: '8px', marginTop: '14px' }}
            >
              Portfolio Showcase
            </h2>
            <p className={`reveal reveal-delay-2 ${inView ? 'in-view' : ''}`} style={{ color: 'var(--muted)', fontFamily: 'var(--font-mono)', fontSize: '0.84rem' }}>
              {activeTab === 'projects'
                ? 'Shipped builds across AI vision, offline networks, and 3D workflows.'
                : 'Verified credentials, cloud internships, and technical accreditations.'}
            </p>
          </div>

          <div
            className={`reveal reveal-delay-2 ${inView ? 'in-view' : ''}`}
            style={{
              display: 'flex',
              background: 'var(--panel)',
              border: '1px solid var(--grid)',
              padding: '4px',
              borderRadius: '999px',
            }}
          >
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '8px 18px',
                  borderRadius: '999px',
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: activeTab === tab.id ? 700 : 500,
                  color: activeTab === tab.id ? 'var(--lime-ink)' : 'var(--muted)',
                  background: activeTab === tab.id ? 'var(--lime)' : 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Bar for Projects */}
        {activeTab === 'projects' && (
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className="font-mono text-xs px-3.5 py-1.5 rounded-full cursor-pointer transition-all"
                style={{
                  background: filter === f.id ? 'color-mix(in srgb, var(--lime) 14%, var(--panel))' : 'var(--panel)',
                  color: filter === f.id ? 'var(--lime)' : 'var(--muted)',
                  border: `1px solid ${filter === f.id ? 'var(--lime)' : 'var(--grid)'}`,
                  fontWeight: filter === f.id ? 700 : 500,
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}

        <div key={activeTab} className="reveal in-view">
          {activeTab === 'projects' && (
            <>
              <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                <AnimatePresence mode="popLayout">
                  {filteredRepos.map((repo, i) => (
                    <ProjectCard
                      key={repo.id}
                      repo={repo}
                      index={i}
                      featured={i === 0}
                      onSelect={() => setSelectedRepo(repo)}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>

              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '48px' }}>
                <StarBorder
                  as="a"
                  href="https://github.com/kaushik21k?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  color="var(--lime)"
                  speed="5s"
                  thickness={2}
                  innerClassName="inline-flex items-center gap-2 font-mono text-xs font-semibold px-6 py-3 rounded-full bg-[var(--panel)] text-[var(--ink)] cursor-pointer"
                  style={{ borderRadius: '999px', textDecoration: 'none' }}
                >
                  Explore All GitHub Repositories
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                  </svg>
                </StarBorder>
              </div>
            </>
          )}

          {activeTab === 'certificates' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {CERTIFICATES.map((cert, i) => (
                <div key={i} className={`reveal reveal-delay-${Math.min(i + 1, 5)} in-view`}>
                  <GlareHover
                    width="100%"
                    height="100%"
                    background="var(--panel)"
                    borderRadius="16px"
                    borderColor="var(--grid)"
                    glareColor="#D6FF3E"
                    glareOpacity={0.07}
                    glareAngle={-30}
                    glareSize={200}
                    transitionDuration={600}
                    className="project-card"
                    style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '24px' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', position: 'relative', zIndex: 1 }}>
                      <span className="chip chip-lime">Verified</span>
                      <a href={`/assets/certificates/${cert.file}`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--lime)' }} aria-label={`Open ${cert.title}`}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                        </svg>
                      </a>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', fontWeight: 700, color: 'var(--ink)', marginBottom: '8px', position: 'relative', zIndex: 1 }}>
                      {cert.title}
                    </h3>
                    <p style={{ fontSize: '0.86rem', color: 'var(--body)', lineHeight: 1.55, flex: 1, position: 'relative', zIndex: 1 }}>
                      {cert.org}
                    </p>
                    <div style={{ marginTop: '14px', paddingTop: '10px', borderTop: '1px solid var(--grid)', position: 'relative', zIndex: 1 }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--muted)' }}>{cert.date}</span>
                    </div>
                  </GlareHover>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Project Case Study Modal */}
      <AnimatePresence>
        {selectedRepo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedRepo(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl p-6 sm:p-8"
              style={{
                background: 'var(--panel)',
                border: '1px solid var(--grid)',
                boxShadow: '0 32px 90px -20px rgba(0,0,0,0.8)',
              }}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="studio-kicker mb-3">Project Inspector</span>
                  <h3 className="font-display text-2xl font-bold text-[var(--ink)] mt-2">
                    {cleanName(selectedRepo.name)}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedRepo(null)}
                  className="font-mono text-xs px-3 py-1.5 rounded-full border border-[var(--grid)] text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                >
                  ESC
                </button>
              </div>

              <p className="text-[var(--body)] leading-relaxed mb-6">
                {selectedRepo.description ?? 'A hands-on software engineering build focused on reliability and clean UX.'}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedRepo.language && (
                  <span className="chip chip-blue">{selectedRepo.language}</span>
                )}
                {(selectedRepo.topics ?? []).map((t) => (
                  <span key={t} className="chip">
                    #{t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-[var(--grid)]">
                <a
                  href={selectedRepo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-lime"
                >
                  View Source on GitHub
                </a>
                {selectedRepo.homepage && (
                  <a
                    href={selectedRepo.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    Open Live App ↗
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
