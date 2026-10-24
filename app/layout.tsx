import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';

// Fonts are self-hosted (app/fonts) so builds never depend on Google Fonts.
const anton = localFont({
  src: './fonts/anton-latin-400-normal.woff2',
  variable: '--font-anton',
  weight: '400',
  display: 'swap',
});

const serif = localFont({
  src: [
    { path: './fonts/instrument-serif-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/instrument-serif-latin-400-italic.woff2', weight: '400', style: 'italic' },
  ],
  variable: '--font-serif',
  display: 'swap',
});

const sans = localFont({
  src: [
    { path: './fonts/instrument-sans-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/instrument-sans-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/instrument-sans-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.team-megabyte.com'),
  title: {
    default: "Team Megabyte — Pakistan's RoboWar Combat Team",
    template: '%s — Team Megabyte',
  },
  description:
    "Pakistan's RoboWar combat robotics team. Expert engineers, fearless builders and fierce competitors — forged in battle, driven by passion, united as Megabyte.",
  keywords: ['Team Megabyte', 'combat robots', 'RoboWar', 'robotics', 'Pakistan', 'NASCON', 'heavyweight robot'],
  openGraph: {
    title: "Team Megabyte — Pakistan's RoboWar Combat Team",
    description: 'Forged in battle, driven by passion, united as Megabyte.',
    type: 'website',
    images: ['/media/photos/gold-four.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#000000',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${anton.variable} ${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
