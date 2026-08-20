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
  title: 'Kaushik K — Software Developer',
  description:
    'Portfolio of Kaushik K, Software Developer with experience in React.js, Python, and Full-Stack development.',
  keywords: ['Kaushik K', 'portfolio', 'CSE', 'Software Developer', 'React.js', 'Python', 'FastAPI'],
  authors: [{ name: 'Kaushik K', url: 'https://github.com/kaushik21k' }],
  openGraph: {
    title: 'Kaushik K — AI & Full-Stack Engineer',
    description: 'Full-Stack & AI Enthusiast building real-world solutions.',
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
      className={`scroll-smooth ${spaceGrotesk.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
