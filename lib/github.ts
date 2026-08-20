import { GitHubUser, GitHubRepo, GitHubData } from '@/types/github';

const GITHUB_USERNAME = 'kaushik21k';
const GITHUB_API = 'https://api.github.com';

// Hardcoded fallback project data
export const FALLBACK_PROJECTS = [
  {
    id: 1,
    name: 'Food-Fit',
    full_name: 'kaushik21k/Food-Fit',
    html_url: 'https://github.com/kaushik21k/Food-Fit',
    description: 'Food image recognition system that surfaces nutrient breakdowns from a photo',
    fork: false,
    language: 'TypeScript',
    stargazers_count: 0,
    watchers_count: 0,
    forks_count: 0,
    open_issues_count: 0,
    created_at: '2025-12-22T16:57:18Z',
    updated_at: '2025-12-22T16:59:08Z',
    pushed_at: '2025-12-22T16:59:04Z',
    homepage: null,
    topics: ['ai', 'food', 'recognition'],
    visibility: 'public',
  },
  {
    id: 2,
    name: 'Ondrinai',
    full_name: 'kaushik21k/Ondrinai',
    html_url: 'https://github.com/kaushik21k/Ondrinai',
    description: 'Offline-first emergency communication app for when networks go down',
    fork: false,
    language: 'HTML',
    stargazers_count: 0,
    watchers_count: 0,
    forks_count: 0,
    open_issues_count: 0,
    created_at: '2026-02-24T11:58:53Z',
    updated_at: '2026-02-24T12:11:06Z',
    pushed_at: '2026-02-24T12:09:34Z',
    homepage: null,
    topics: ['offline', 'emergency', 'communication'],
    visibility: 'public',
  },
  {
    id: 3,
    name: 'Rural-Funds-Tracking',
    full_name: 'kaushik21k/Rural-Funds-Tracking',
    html_url: 'https://github.com/kaushik21k/Rural-Funds-Tracking',
    description: 'Public interface for tracking rural development fund flow and use',
    fork: false,
    language: 'TypeScript',
    stargazers_count: 0,
    watchers_count: 0,
    forks_count: 0,
    open_issues_count: 0,
    created_at: '2026-02-24T08:28:03Z',
    updated_at: '2026-02-24T08:43:31Z',
    pushed_at: '2026-02-24T08:43:27Z',
    homepage: null,
    topics: ['government', 'transparency', 'tracking'],
    visibility: 'public',
  },
  {
    id: 4,
    name: 'Loan-Management',
    full_name: 'kaushik21k/Loan-Management',
    html_url: 'https://github.com/kaushik21k/Loan-Management',
    description: 'Loan tracking system with repayment calculation logic',
    fork: false,
    language: 'CSS',
    stargazers_count: 0,
    watchers_count: 0,
    forks_count: 0,
    open_issues_count: 0,
    created_at: '2025-12-22T17:01:46Z',
    updated_at: '2025-12-22T17:04:17Z',
    pushed_at: '2025-12-22T17:04:10Z',
    homepage: null,
    topics: ['finance', 'loans', 'calculator'],
    visibility: 'public',
  },
  {
    id: 5,
    name: 'ECSIS-',
    full_name: 'kaushik21k/ECSIS-',
    html_url: 'https://github.com/kaushik21k/ECSIS-',
    description: 'Student database management system',
    fork: false,
    language: 'TypeScript',
    stargazers_count: 0,
    watchers_count: 0,
    forks_count: 0,
    open_issues_count: 0,
    created_at: '2026-03-29T13:49:38Z',
    updated_at: '2026-03-29T13:51:02Z',
    pushed_at: '2026-03-29T13:50:58Z',
    homepage: null,
    topics: ['database', 'students', 'management'],
    visibility: 'public',
  },
  {
    id: 6,
    name: 'HM',
    full_name: 'kaushik21k/HM',
    html_url: 'https://github.com/kaushik21k/HM',
    description: '3D workflow tooling for milling-machine operations',
    fork: false,
    language: 'HTML',
    stargazers_count: 0,
    watchers_count: 0,
    forks_count: 0,
    open_issues_count: 0,
    created_at: '2026-04-06T07:18:27Z',
    updated_at: '2026-05-15T09:50:09Z',
    pushed_at: '2026-04-06T07:23:37Z',
    homepage: 'https://hm-sigma-nine.vercel.app',
    topics: ['3d', 'milling', 'workflow'],
    visibility: 'public',
  },
] as GitHubRepo[];

const FEATURED_REPO_NAMES = [
  'Food-Fit',
  'Ondrinai',
  'Rural-Funds-Tracking',
  'Loan-Management',
  'ECSIS-',
  'HM',
];

export async function getGitHubData(): Promise<GitHubData> {
  const lastUpdated = new Date().toISOString();

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`${GITHUB_API}/users/${GITHUB_USERNAME}`, {
        headers: { Accept: 'application/vnd.github.v3+json' },
        next: { revalidate: 3600 }, // revalidate every hour
      }),
      fetch(`${GITHUB_API}/users/${GITHUB_USERNAME}/repos?per_page=20&sort=updated`, {
        headers: { Accept: 'application/vnd.github.v3+json' },
        next: { revalidate: 3600 },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API error: ${userRes.status} / ${reposRes.status}`);
    }

    const user: GitHubUser = await userRes.json();
    const allRepos: GitHubRepo[] = await reposRes.json();

    // Filter to featured repos, keep order from FEATURED_REPO_NAMES
    const repos = FEATURED_REPO_NAMES.map(
      (name) => allRepos.find((r) => r.name === name) ?? FALLBACK_PROJECTS.find((r) => r.name === name)!
    ).filter(Boolean) as GitHubRepo[];

    return { user, repos, lastUpdated };
  } catch (err) {
    console.error('GitHub fetch failed, using fallback:', err);
    return {
      user: null,
      repos: FALLBACK_PROJECTS,
      lastUpdated,
      error: 'Using cached data — GitHub API unavailable',
    };
  }
}
