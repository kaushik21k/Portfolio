# Kaushik K — Student Portfolio

> **Engineering Notebook** aesthetic — graph-paper cream base, vivid highlighter accents, ink headings, and CAD-style UI details.

Built with **Next.js 14+ (App Router) + TypeScript + Tailwind CSS**.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript — strict, no `any` |
| Styling | Tailwind CSS + vanilla CSS custom properties |
| Animations | CSS transitions + IntersectionObserver |
| Data | GitHub REST API (server-fetched, hourly revalidation, hardcoded fallback) |

---

## Project Structure

```
app/
  layout.tsx          # Root layout with SEO metadata
  page.tsx            # Server Component — fetches GitHub data
  globals.css         # Design tokens, utility classes, animations
components/
  Nav.tsx             # Scrollspy nav + progress bar + CAD cursor readout
  Hero.tsx            # Letter-by-letter reveal + engineering title block
  About.tsx           # Bio + 4-step education timeline
  Skills.tsx          # Technical parts list by category
  Projects.tsx        # 6 GitHub project cards with spotlight hover
  Stats.tsx           # Count-up stat cards (live GitHub data)
  Contact.tsx         # Sign-off section with contact sheet
  SectionBackground.tsx  # Wrapper for per-section animated backgrounds
  reactbits/          # Vendored React Bits components (Ballpit, Threads, etc.)
hooks/
  useCursorPosition.ts    # Live mouse X/Y
  useInView.ts            # IntersectionObserver scroll-reveal hook
  useReducedMotion.ts     # prefers-reduced-motion query
  useSectionVisibility.ts # Lazy-mount + active context cap for backgrounds
  useScrollProgress.ts    # Scroll % + active section for nav scrollspy
lib/
  github.ts           # Typed GitHub API client + fallback data
types/
  github.ts           # Shared TypeScript types for API responses
```

---

## Getting Started

### Prerequisites

- Node.js 18.17+ (LTS recommended)
- npm 9+

### Install

```bash
npm install
```

### Run dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

---

## Deployment

### Vercel (recommended — zero config)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo
3. Vercel auto-detects Next.js — click **Deploy**

Your site is live in ~60 seconds. Vercel handles builds, CDN, and automatic HTTPS.

### Netlify (alternative)

1. Push to GitHub
2. Go to [netlify.com](https://netlify.com) → **Add new site** → Import from Git
3. Build command: `npm run build`  
   Publish directory: `.next`
4. Install the **Netlify Next.js plugin**: it will be detected automatically if you have `@netlify/plugin-nextjs` in devDependencies.

> **Vercel is strongly recommended** for Next.js — it's made by the same team and supports all App Router features (Server Components, Route Handlers, ISR) out of the box.

---

## GitHub API

Data is fetched server-side at build time and revalidated every 3600 seconds (ISR).  
Falls back to hardcoded project data if the API is rate-limited or unavailable.

No API token needed for public profile data — but adding `GITHUB_TOKEN` as an env variable will raise the rate limit from 60 → 5000 req/hour:

```env
# .env.local (optional)
GITHUB_TOKEN=ghp_yourtoken
```

Then update `lib/github.ts` headers:

```ts
headers: {
  Accept: 'application/vnd.github.v3+json',
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
},
```

---

## Background & Motion System

Every section gets a **different** animated background, matched to that section's purpose. Variety across sections is the point — consistency comes from all backgrounds sharing the same four-color accent palette (`#2F6FED`, `#FF3E7F`, `#FFD23F`, `#16C79A`), not from repeating one component. All components are vendored from [React Bits](https://reactbits.dev), re-themed via props only — internal logic is untouched.

### Section → Background Mapping

| Section | Component | Why | Intensity |
|---|---|---|---|
| **Hero** | `Ballpit` | 3D physics spheres in all four accents — bold first impression | High — full opacity, `followCursor` on |
| **About** | `Threads` | Slow ink pen-stroke lines — reads like notebook page strokes | Low — ink color at ~18% opacity |
| **Skills** | `RippleGrid` | Grid ripples on interaction — "schematic responding to touch" | Low-med — muted `#E0DCCB` grid lines |
| **Projects** | *(static CSS grid)* | Project cards are the content — keep calm for legibility | None / static only |
| **Stats** | `LightRays` | Converging rays draw eyes to count-up numbers — "telemetry" feel | Medium — accent blue at 22% opacity |
| **Contact** | `Waves` | Gentle slow waves — calm sign-off rather than energy burst | Low — soft ink/gray tone |

### Performance Architecture

- All backgrounds are **client components** loaded via `next/dynamic` with `{ ssr: false }`
- **Lazy mounting**: backgrounds are only mounted once their section enters IntersectionObserver range (~200px before viewport)
- **Max 2 active contexts**: only the currently-visible sections animate; off-screen backgrounds are paused via visibility toggling to avoid GPU overload from 6 simultaneous canvas/WebGL contexts
- **`prefers-reduced-motion`**: each background falls back to a static CSS gradient when the user has reduced motion enabled — no canvas, no animation loops
- Each background sits in an `absolute inset-0 z-0` wrapper behind the section's `z-1` content — never `fixed`, never above text

### Key Files

- `hooks/useSectionVisibility.ts` — global IntersectionObserver + active context cap
- `components/SectionBackground.tsx` — wrapper handling positioning, reduced-motion fallback, and visibility toggling

---

## Design Tokens

| Token | Value | Usage |
|---|---|---|
| `--bg` | `#F7F5EF` | Page background (cream) |
| `--panel` | `#FFFFFF` | Cards / panels |
| `--grid` | `#E0DCCB` | Graph-paper lines, borders |
| `--ink` | `#16181D` | Headings, heavy text |
| `--body` | `#3A3A34` | Body copy |
| `--muted` | `#6B6B63` | Labels, captions |
| `--blue` | `#2F6FED` | Primary links, nav active |
| `--pink` | `#FF3E7F` | CTA button, highlights |
| `--yellow` | `#FFD23F` | Hover states, cursor readout |
| `--green` | `#16C79A` | Success, status, secondary tags |

Fonts: **Space Grotesk** (display), **IBM Plex Sans** (body), **IBM Plex Mono** (utility/code)

---

## License

MIT — feel free to fork and adapt for your own portfolio.
