import type { Metadata } from 'next';
import { Space_Grotesk, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--next-font-display',
  display: 'swap',
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--next-font-body',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--next-font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Kaushik K — Full-Stack & AI Studio Portfolio',
  description:
    'Interactive portfolio of Kaushik K — Computer Science Engineer building full-stack web apps, AI vision systems, and 3D workflows.',
  keywords: ['Kaushik K', 'portfolio', 'CSE', 'Software Developer', 'React.js', 'Next.js', 'Python', 'FastAPI', 'AI'],
  authors: [{ name: 'Kaushik K', url: 'https://github.com/kaushik21k' }],
  openGraph: {
    title: 'Kaushik K — Full-Stack & AI Engineer',
    description: 'Interactive cinema-studio engineering portfolio featuring real-world AI, full-stack, and 3D projects.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${spaceGrotesk.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.remove('dark');}else{document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
